// Background service worker - manages downloads
// Supports DRM video via HLS manifest parsing and AES-128 decryption

let authCookies = {};
// Loopback files served by pdhelper: delete the helper-side temp once Chrome saved the copy.
const pdServedFiles = new Map();
chrome.downloads.onChanged.addListener((delta) => {
  if (!delta.state || delta.state.current !== 'complete') return;
  const u = pdServedFiles.get(delta.id);
  if (!u) return;
  pdServedFiles.delete(delta.id);
  const m = /\/file\/([^?]+)$/.exec(u);
  if (!m) return;
  const name = decodeURIComponent(m[1]).split('/').pop();
  fetch('http://127.0.0.1:8798/cleanup?name=' + encodeURIComponent(name))
    .then(r => r.json()).then(j => console.log('[personal-downloader] cleanup', name, j))
    .catch(e => console.warn('[personal-downloader] cleanup failed', e.message));
});

chrome.runtime.onMessage.addListener((msg, sender, respond) => {
  switch (msg.action) {
    case 'download':
      handleDownload(msg, respond);
      return true; // keep channel open for async response
    case 'download-hls':
      handleHlsDownload(msg, respond);
      return true;
    case 'get-status':
      respond({ status: 'unknown' });
      break;
    case 'auth-captured':
      authCookies[msg.platform] = msg.cookies;
      respond({ ok: true });
      break;
    case 'pd-relay':
      // Relay a DRM diagnostic payload to the local receiver (tools/local-receiver.py).
      fetch('http://127.0.0.1:8799/' + msg.kind, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(msg.payload),
      }).then(() => respond({ ok: true })).catch(e => respond({ ok: false, error: e.message }));
      return true; // async respond
    case 'get-progress':
      fetch('http://127.0.0.1:8798/progress').then(r => r.json()).then(j => respond({ ok: true, progress: j }))
        .catch(e => respond({ ok: false, error: e.message }));
      return true;
    case 'get-challenge':
      fetch('http://127.0.0.1:8798/challenge', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dashUrl: msg.dashUrl })
      }).then(r => r.json()).then(j => respond(j))
        .catch(e => respond({ ok: false, error: e.message }));
      return true;
    case 'plain-download':
      // Non-DRM video: let the helper fetch/convert it (logs the URL + sniffs content),
      // then save the loopback file.
      fetch('http://127.0.0.1:8798/plain-download', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: msg.url, mediaId: msg.mediaId || null, postId: msg.postId || null, diag: msg.mediaJson || null }),
      }).then(r => r.json()).then(j => {
        if (!j.ok) return respond({ ok: false, error: j.error || 'helper plain failed' });
        chrome.downloads.download(
          { url: j.url, filename: 'of-' + (msg.mediaId || msg.postId || 'video') + '.mp4', saveAs: false },
          (downloadId) => { if (downloadId) pdServedFiles.set(downloadId, j.url); respond({ ok: !!downloadId && !chrome.runtime.lastError, downloadId, key: j.kind, bytes: j.bytes, url: j.url, error: chrome.runtime.lastError ? chrome.runtime.lastError.message : null }); }
        );
      }).catch(e => respond({ ok: false, error: String(e) }));
      return true;
    case 'drm-download':
      // Local Rust helper (~/ofd/wvkey/src/bin/pdhelper.rs) downloads the post's DASH
      // segments, unwraps the content key from the license and returns a decrypted MP4 URL;
      // hand that URL to chrome.downloads.
      fetch('http://127.0.0.1:8798/drm-download', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ licenseB64: msg.licenseB64, challengeB64: msg.challengeB64, dashUrl: msg.dashUrl || null, mediaId: msg.mediaId || null, postId: msg.postId || null, resolveErr: msg.resolveErr || null }),
      })
        .then(r => r.json())
        .then(j => {
          if (!j.ok) { respond(j); return; }
          chrome.downloads.download(
            { url: j.url, filename: 'of-' + (msg.mediaId || msg.postId || 'video') + '-decrypted.mp4', saveAs: false },
            (downloadId) => { if (downloadId) pdServedFiles.set(downloadId, j.url); respond({ ok: true, downloadId, key: j.key, bytes: j.bytes, url: j.url, src: j.src || null, error: j.error || null }); }
          );
        })
        .catch(e => respond({ ok: false, error: e.message }));
      return true; // async respond
    case 'get-drm-config':
      // The service worker runs under the extension's origin + host_permissions, so this
      // cross-origin fetch is NOT CORS-blocked (a content script's fetch is page-origin and
      // is blocked). The config rotates ~hourly, so fetch fresh on every request.
      fetchDrmConfig()
        .then(cfg => respond({ ok: true, config: cfg }))
        .catch(e => respond({ ok: false, error: e.message }));
      return true; // async respond
    default:
      respond({ ok: false, error: 'Unknown action' });
  }
});

// Fetch the live OnlyFans dynamic signing rules. Public, no auth, no user data. The old
// StreamFork mirror (api.streamfork.com/api/video/onlyfans.json) went stale (it kept serving the
// 63556:...:6a7b05e3 family while OnlyFans moved to 69750:...:6b22cb2d on 2026-12-16).
async function fetchDrmConfig() {
  const ts = Date.now();
  const urls = [
    'https://raw.githubusercontent.com/Fanclan/OnlyFans-Dynamic-Rules/main/rules.json?ts=' + ts,
    'https://raw.githubusercontent.com/amotrak/onlyfans-deobfuscator/main/dynamic-rules.json?ts=' + ts,
  ];
  for (const u of urls) {
    try {
      const r = await fetch(u, { cache: 'no-store' });
      if (!r.ok) continue;
      const cfg = await r.json();
      if (cfg && cfg.static_param && (cfg.format || (cfg.prefix != null && cfg.suffix != null))) return cfg;
    } catch (e) { /* try next */ }
  }
  throw new Error('all rule sources failed');
}

async function handleDownload(msg, respond) {
  try {
    console.log('[personal-downloader] Downloading:', msg.url);
    const headers = { 'User-Agent': navigator.userAgent };
    if (msg.cookies) {
      headers['Cookie'] = msg.cookies;
    }

    // Check if this is an HLS/DASH DRM video
    if (msg.url.includes('.m3u8') || msg.type === 'drm-video') {
      await handleHlsDownload(msg, respond);
      return;
    }

    const resp = await fetch(msg.url, { headers });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

    const blob = await resp.blob();
    const base64 = await blobToBase64(blob);
    const ext = getExtension(msg.filename || 'download');
    const dataUrl = `data:application/octet-stream;base64,${base64}`;

    chrome.downloads.download({
      url: dataUrl,
      filename: msg.filename || 'download',
      saveAs: false,
      conflictAction: 'uniquify'
    }, (downloadId) => {
      console.log('[personal-downloader] Download started, id:', downloadId);
      respond({ status: 'success', downloadId });
    });
  } catch (e) {
    console.error('[personal-downloader] Download failed:', e);
    respond({ status: 'error', error: e.message });
  }
}

function getExtension(filename) {
  const parts = filename.split('.');
  return parts.length > 1 ? parts.pop() : '';
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result.split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

// HLS manifest parser and DRM video downloader
async function handleHlsDownload(msg, respond) {
  try {
    console.log('[personal-downloader] HLS download:', msg.url);
    const headers = { 'User-Agent': navigator.userAgent };
    if (msg.cookies) {
      headers['Cookie'] = msg.cookies;
    }

    // Fetch the HLS manifest
    const resp = await fetch(msg.url, { headers });
    if (!resp.ok) throw new Error(`HTTP ${resp.status} for manifest`);
    const manifest = await resp.text();

    // Parse the manifest to get segment URLs
    const segments = parseHlsManifest(manifest);
    console.log('[personal-downloader] Found', segments.length, 'segments');

    // Download the encryption key if present
    let key = null;
    if (segments.keyUrl) {
      console.log('[personal-downloader] Downloading encryption key');
      const keyResp = await fetch(segments.keyUrl, { headers });
      key = await keyResp.arrayBuffer();
    }

    // Download each segment and decrypt
    let allData = new Uint8Array(0);
    for (let i = 0; i < segments.urls.length; i++) {
      console.log(`[personal-downloader] Downloading segment ${i + 1}/${segments.urls.length}`);
      const segResp = await fetch(segments.urls[i], { headers });
      let segData = await segResp.arrayBuffer();

      // Decrypt if key is present
      if (key) {
        segData = await decryptAesCbc(segData, key, new Uint8Array(16).fill(0));
      }

      // Concatenate
      const combined = new Uint8Array(allData.length + segData.length);
      combined.set(allData);
      combined.set(new Uint8Array(segData), allData.length);
      allData = combined;
    }

    // Save the final video
    const blob = new Blob([allData], { type: 'video/mp4' });
    const base64 = await blobToBase64(blob);
    const filename = msg.filename || `download-${Date.now()}.mp4`;
    const dataUrl = `data:video/mp4;base64,${base64}`;

    chrome.downloads.download({
      url: dataUrl,
      filename: filename,
      saveAs: false,
      conflictAction: 'uniquify'
    }, (downloadId) => {
      console.log('[personal-downloader] HLS download started, id:', downloadId);
      respond({ status: 'success', downloadId });
    });
  } catch (e) {
    console.error('[personal-downloader] HLS download failed:', e);
    respond({ status: 'error', error: e.message });
  }
}

// Parse HLS manifest to extract segment URLs and encryption key
function parseHlsManifest(manifest) {
  const lines = manifest.split('\n');
  const segments = { urls: [], keyUrl: null };

  let baseUrl = '';
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('#')) {
      // Check for encryption key
      if (trimmed.includes('KEY:')) {
        const uriMatch = trimmed.match(/URI="([^"]+)"/);
        if (uriMatch) {
          segments.keyUrl = resolveUrl(baseUrl, uriMatch[1]);
        }
      }
    } else if (trimmed && !trimmed.startsWith('#EXT')) {
      // This is a segment URL
      segments.urls.push(resolveUrl(baseUrl, trimmed));
    }
  }

  return segments;
}

// Resolve relative URL
function resolveUrl(base, url) {
  try {
    return new URL(url, base).toString();
  } catch {
    return url;
  }
}

// AES-128-CBC decryption
async function decryptAesCbc(data, key, iv) {
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    key,
    { name: 'AES-CBC' },
    false,
    ['decrypt']
  );

  const decrypted = await crypto.subtle.decrypt(
    { name: 'AES-CBC', iv: iv },
    cryptoKey,
    data
  );

  return decrypted;
}
