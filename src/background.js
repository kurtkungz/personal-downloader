// Background service worker — bridges the content script to the local pdhelper and
// saves helper output files via chrome.downloads.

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
      // cross-origin fetch is NOT CORS-blocked. The config rotates ~hourly, so fetch fresh.
      fetchDrmConfig()
        .then(cfg => respond({ ok: true, config: cfg }))
        .catch(e => respond({ ok: false, error: e.message }));
      return true; // async respond
    default:
      respond({ ok: false, error: 'Unknown action' });
  }
});

// Fetch the live OnlyFans dynamic signing rules. Public, no auth, no user data.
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

// Photo downloads: fetch with the user's cookies, then save as a data URL.
async function handleDownload(msg, respond) {
  try {
    console.log('[personal-downloader] Downloading:', msg.url);
    const headers = { 'User-Agent': navigator.userAgent };
    if (msg.cookies) headers['Cookie'] = msg.cookies;

    const resp = await fetch(msg.url, { headers });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

    const base64 = await blobToBase64(await resp.blob());
    chrome.downloads.download({
      url: `data:application/octet-stream;base64,${base64}`,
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

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result.split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
