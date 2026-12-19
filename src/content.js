// Content script (ISOLATED world) — injects per-post download UI and publishes the
// runtime DRM-challenge override into the shared DOM. The actual /drm/widevine
// interceptor (swap-drm.js) is a `world:"MAIN"` content script in the manifest, so it
// runs in the page's JS context directly — no <script src> injection, which OnlyFans's
// CSP blocks. We only need to hand an optional override across worlds, and the DOM is
// shared, so we write document.documentElement.dataset.pdChallenge for swap-drm.js to read.

(function () {
  const HOSTS = ['onlyfans', 'fansly', 'justforfans', 'privacy'];
  const isTarget = () => {
    const h = window.location.hostname;
    return HOSTS.some(x => h.includes(x));
  };

  // Publish an override challenge (from chrome.storage) into the shared DOM so the
  // main-world swap-drm.js can pick it up on its next intercept. CSP-safe (no inline
  // script, no cross-world globals).
  function publishOverride() {
    try {
      chrome.storage.local.get('drmChallengeB64', (r) => {
        if (r && r.drmChallengeB64) {
          document.documentElement.dataset.pdChallenge = r.drmChallengeB64;
          console.log('[personal-downloader] DRM challenge override published to DOM');
        }
      });
    } catch (e) { /* storage unavailable — bundled default stands */ }
  }

  // Fetch the live OnlyFans signing config (rotates ~hourly) via the background service
  // worker, which runs under the extension's origin + host_permissions and is therefore NOT
  // CORS-blocked (a content script's own fetch is page-origin and IS blocked). Publish the
  // result into the shared DOM so the main-world swap-drm.js can sign with the current config.
  function publishDrmConfig() {
    // If the extension was reloaded while this page stayed open, the OLD content-script
    // instance's chrome.runtime is "invalidated" — its sendMessage throws. That's recoverable:
    // a page reload runs the NEW content script with a valid context. Don't crash; guard and
    // let the retry loop (below) re-publish once the context is live.
    try {
      if (!chrome || !chrome.runtime || !chrome.runtime.id) {
        console.warn('[personal-downloader] extension context not ready yet; retrying config publish');
        return;
      }
      chrome.runtime.sendMessage({ action: 'get-drm-config' }, (resp) => {
        if (chrome.runtime.lastError) {
          console.warn('[personal-downloader] DRM config message failed:', chrome.runtime.lastError.message);
          return;
        }
        if (resp && resp.ok && resp.config) {
          document.documentElement.dataset.pdConfig = JSON.stringify(resp.config);
          console.log('[personal-downloader] DRM config published to DOM (prefix=' + (resp.config.start || resp.config.prefix) + ')');
        } else {
          console.warn('[personal-downloader] DRM config fetch failed:', resp && resp.error);
        }
      });
    } catch (e) {
      console.warn('[personal-downloader] publishDrmConfig error (context invalidated?):', e && e.message);
    }
  }

  // Start the config fetch immediately (content.js runs at document_start) so the config is
  // in the DOM well before the video triggers a license request. Poll until it lands — this
  // bridges the post-reload "Extension context invalidated" window — then keep a slow refresh.
  if (isTarget()) {
    publishDrmConfig();
    const t = setInterval(() => {
      if (document.documentElement.dataset.pdConfig) { clearInterval(t); return; }
      publishDrmConfig();
    }, 3000);
    setTimeout(() => clearInterval(t), 5 * 60 * 1000);
  }
  setInterval(() => { if (isTarget()) publishDrmConfig(); }, 5 * 60 * 1000);

  document.addEventListener('DOMContentLoaded', () => {
    console.log('[personal-downloader] Content script loaded');
    if (isTarget()) {
      // Auth capture injector (main-world, via <script src> — allowed on the pages that
      // still permit it; swap-drm.js no longer needs this).
      injectAuthScript();
      publishOverride();
      publishDrmConfig();
    }
    observePosts();
  });

  // Inject auth capture script
  function injectAuthScript() {
    if (document.getElementById('personal-downloader-injector')) return;
    const script = document.createElement('script');
    script.src = chrome.runtime.getURL('dist/injector.js');
    script.id = 'personal-downloader-injector';
    document.head.appendChild(script);
    console.log('[personal-downloader] Auth injector loaded');
  }

  // Find post media and inject download button
  function injectDownloadForPost(postEl) {
    const media = getPostMedia(postEl);
    if (media.length === 0) return;
    let toolsEl = postEl.querySelector('.b-post__tools');
    if (!toolsEl) {
      toolsEl = document.createElement('div');
      toolsEl.className = 'download-group';
      toolsEl.style.cssText = 'margin-top: 10px; display: flex; gap: 8px;';
      postEl.appendChild(toolsEl);
    } else {
      if (toolsEl.querySelector('.download-group')) return;
      const group = document.createElement('div');
      group.className = 'download-group';
      group.style.cssText = 'display: flex; gap: 8px;';
      toolsEl.appendChild(group);
      toolsEl = group;
    }
    media.forEach(item => {
      const btn = createDownloadButton(item);
      toolsEl.appendChild(btn);
    });
    console.log('[personal-downloader] Injected download button for post');
  }

  function createDownloadButton(media) {
    const btn = document.createElement('button');
    btn.textContent = media.type === 'video' ? '\u2b07 Download video' : '\u2b07 Download';
    btn.style.cssText = `
      padding: 6px 12px;
      background: #2196f3;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 12px;
    `;
    btn.addEventListener('click', () => downloadMedia(media, btn));
    return btn;
  }

  function getPostMedia(postEl) {
    const media = [];
    const seen = new Set();
    const videos = Array.from(postEl.querySelectorAll('video'));
    videos.forEach(video => {
      media.push({ type: 'video', element: video, postEl: postEl });
    });
    postEl.querySelectorAll('img').forEach(img => {
      if (!img.src || !(img.width > 100)) return;
      // OnlyFans renders a video post's preview as an <img> whose filename is
      // "<hash>_frame_0.jpg" (the <video> element itself only appears once played).
      // OF also prints the same <img> twice (two wrappers) -> dedupe by src.
      const key = img.src.split('?')[0];
      if (seen.has(key)) return;
      // Skip the video's poster/thumbnail when a real <video> sibling exists.
      if (videos.length) {
        let a = img.parentElement;
        while (a && a !== postEl) {
          if (a.contains(videos[0])) return;
          a = a.parentElement;
        }
      }
      seen.add(key);
      if (/_frame_0\.(jpe?g|png|webp)/i.test(key)) {
        media.push({ type: 'video', element: img, postEl: postEl });
      } else {
        media.push({ type: 'photo', url: img.src, element: img });
      }
    });
    return media;
  }

  function findAndInjectPosts() {
    const posts = document.querySelectorAll('div[id^="postId_"]');
    if (posts.length === 0) {
      document.querySelectorAll('.b-post, .post, .onlyfans-post').forEach(post => {
        if (!post.querySelector('.download-group')) {
          injectDownloadForPost(post);
        }
      });
      return;
    }
    posts.forEach(post => {
      if (!post.querySelector('.download-group')) {
        injectDownloadForPost(post);
      }
    });
  }

  function observePosts() {
    findAndInjectPosts();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.querySelector('.download-group')) {
          injectDownloadForPost(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '200px 0px' });
    const postObserver = new MutationObserver((mutations) => {
      mutations.forEach(mutation => {
        mutation.addedNodes.forEach(node => {
          if (node.nodeType === 1) {
            if (node.id && node.id.startsWith('postId_')) {
              observer.observe(node);
            } else if (node.querySelectorAll) {
              node.querySelectorAll('div[id^="postId_"]').forEach(el => observer.observe(el));
            }
          }
        });
      });
    });
    postObserver.observe(document.body, { childList: true, subtree: true });
    window.addEventListener('popstate', findAndInjectPosts);
    window.addEventListener('pushstate', findAndInjectPosts);
    window.addEventListener('replacestate', findAndInjectPosts);
  }

  function pdToast(text, ms) {
    let el = document.getElementById("pd-toast");
    if (!el) { el = document.createElement("div"); el.id = "pd-toast"; el.style.cssText = "position:fixed;z-index:2147483647;top:12px;right:12px;max-width:420px;background:#111;color:#fff;font:12px/1.5 monospace;padding:10px 12px;border-radius:8px;box-shadow:0 4px 16px rgba(0,0,0,.4);white-space:pre-wrap"; document.body.appendChild(el); }
    el.textContent = text; el.style.display = "block";
    clearTimeout(el._t); if (ms) el._t = setTimeout(() => { el.style.display = "none"; }, ms);
  }
  console.log("[personal-downloader] content.js build 11:02 pdver=5 toast-only-progress");

  function downloadMedia(media, btn) {
    console.log('[personal-downloader] Downloading media:', media.type);
    const postEl = media.postEl || (media.element && media.element.closest('div[id^="postId_"]'));
    const postId = postEl && postEl.id ? postEl.id.replace('postId_', '') : null;
    if (media.type === 'video' || postId) {
      console.log('[personal-downloader] DRM download for postId=' + postId);
      pdToast("DRM: post " + postId + " …");
      let resolved = null;
      const timer = setTimeout(() => { window.removeEventListener('message', onMsg); console.error('[personal-downloader] timeout'); pdToast("TIMEOUT: post " + postId, 0); }, 90000);
      function sendLicense(challengeB64) {
        window.postMessage({ pdCmd: 'license', postId: postId, path: resolved.path, dashUrl: resolved.dashUrl, mediaId: resolved.mediaId, challengeB64: challengeB64 }, '*');
      }
      function onMsg(ev) {
        if (ev.source !== window || !ev.data) return;
        if (ev.data.postId && String(ev.data.postId) !== String(postId)) return;
        // phase 1: resolution result
        if (ev.data.pdCmdResult === 'resolved') {
          resolved = ev.data;
          console.log('[personal-downloader] resolved post', postId, 'mediaId=' + resolved.mediaId, 'dash=' + (resolved.dashUrl ? resolved.dashUrl.slice(0, 70) : null), 'plain=' + (resolved.plainUrl ? resolved.plainUrl.slice(0, 70) : null), 'err=' + resolved.resolveErr);
          if (resolved.plainUrl) {
            clearTimeout(timer); window.removeEventListener('message', onMsg);
            const origLabelP = btn ? btn.textContent : '';
            const pvP = setInterval(() => {
              chrome.runtime.sendMessage({ action: 'get-progress' }, (r) => {
                if (!r || !r.ok || !r.progress || !r.progress.phase || r.progress.phase === 'done') return;
                const p = r.progress;
                const mb = (p.done / 1048576).toFixed(0), tot = p.total ? (p.total / 1048576).toFixed(0) : '?';
                const txt = p.pct ? (p.pct + '% (' + mb + '/' + tot + ' MB)') : p.phase;
                pdToast("Download: " + p.phase + " " + txt);
              });
            }, 1000);
            chrome.runtime.sendMessage({ action: "plain-download", url: resolved.plainUrl, mediaJson: resolved.mediaJson || null, mediaId: resolved.mediaId, postId: postId },
              (resp) => { clearInterval(pvP); if (btn) btn.textContent = origLabelP; console.log("[personal-downloader] plain download:", resp); pdToast(resp && resp.ok ? "OK plain video media " + resolved.mediaId + " (" + (resp.bytes || 0) + " bytes)" : "PLAIN ERR: " + ((resp && resp.error) || "no response"), 10000); });
            return;
          }
          if (!resolved.dashUrl) {
            clearTimeout(timer); window.removeEventListener('message', onMsg);
            if (media.type === 'photo' && media.url) {
              // not a video post (or API gave no video) -> download the image
              console.log('[personal-downloader] photo fallback for post ' + postId);
              downloadUrl(media.url, 'jpg');
              return;
            }
            console.error('[personal-downloader] no dashUrl', resolved.resolveErr || '');
            pdToast("ERR resolve: " + (resolved.resolveErr || "no dashUrl"), 0);
            return;
          }
          pdToast("DRM: getting challenge for media " + resolved.mediaId + " …");
          chrome.runtime.sendMessage({ action: 'get-challenge', dashUrl: resolved.dashUrl }, (r) => {
            console.log('[personal-downloader] challenge:', r && r.ok ? ('ok len=' + (r.challengeB64 || '').length + ' kid=' + r.kid) : r);
            if (!r || !r.ok) { clearTimeout(timer); window.removeEventListener('message', onMsg); pdToast("CHALLENGE ERR: " + ((r && r.error) || "no response"), 0); return; }
            sendLicense(r.challengeB64);
          });
          return;
        }
        // phase 2: license result
        if (ev.data.pdCmdResult === 'license') {
          clearTimeout(timer); window.removeEventListener('message', onMsg);
          const { b64, challengeB64, dashUrl, mediaId, resolveErr } = ev.data;
          console.log("[personal-downloader] license b64len=" + (b64 ? b64.length : 0) + " mediaId=" + mediaId + " err=" + resolveErr);
          if (!b64) { console.error('[personal-downloader] no license b64', resolveErr || ''); pdToast("ERR no license: " + (resolveErr || "see console"), 0); return; }
          const origLabel = btn ? btn.textContent : '';
          const pv = setInterval(() => {
            chrome.runtime.sendMessage({ action: 'get-progress' }, (r) => {
              if (!r || !r.ok || !r.progress || !r.progress.phase) return;
              const p = r.progress;
              const mb = (p.done / 1048576).toFixed(0), tot = p.total ? (p.total / 1048576).toFixed(0) : '?';
              const txt = p.pct ? (p.pct + '% (' + mb + '/' + tot + ' MB)') : (p.phase === 'decrypting' ? 'decrypting…' : p.phase);
              pdToast("DRM: " + p.phase + " " + txt);
            });
          }, 1000);
          chrome.runtime.sendMessage({ action: 'drm-download', licenseB64: b64, challengeB64: challengeB64, dashUrl: dashUrl, mediaId: mediaId, postId: postId, resolveErr: resolveErr || null },
            (resp) => { clearInterval(pv); if (btn) btn.textContent = origLabel; console.log('[personal-downloader] DRM download:', resp); if (!resp || !resp.ok) pdToast("HELPER ERR: " + ((resp && resp.error) || "no response"), 0); else pdToast("OK " + (resp.bytes || 0) + " bytes key=" + resp.key + (resp.src ? " [" + resp.src + "]" : "") + "\n(browser download starting…)", 12000); });
        }
      }
      window.addEventListener('message', onMsg);
      window.postMessage({ pdCmd: 'license', postId: postId }, '*');
    } else if (media.type === 'photo') {
      downloadUrl(media.url, 'jpg');
    }
  }

  function downloadUrl(url, extension) {
    const filename = `download-${Date.now()}.${extension}`;
    const cookies = document.cookie;
    chrome.runtime.sendMessage({
      action: 'download',
      url: url,
      filename: filename,
      type: 'video',
      cookies: cookies
    }, response => {
      console.log('[personal-downloader] Download started:', response);
    });
  }

  // Relay DRM diagnostic payloads from the MAIN-world swap-drm.js to the background worker,
  // which POSTs them to the local receiver (page-origin fetch to 127.0.0.1 is LNA-blocked).
  window.addEventListener('message', (ev) => {
    if (ev.source !== window || !ev.data || !ev.data.__pdRelay) return;
    try {
      chrome.runtime.sendMessage({ action: 'pd-relay', kind: ev.data.__pdRelay, payload: ev.data.payload }, () => { void chrome.runtime.lastError; });
    } catch (e) { /* extension reloaded, context invalidated */ }
  });

  chrome.runtime.onMessage.addListener((msg, sender, respond) => {
    switch (msg.action) {
      case 'get-media':
        respond({ media: [] });
        break;
      case 'get-cookies':
        respond({ cookies: document.cookie });
        break;
      default:
        respond({ ok: false });
    }
  });
})();
