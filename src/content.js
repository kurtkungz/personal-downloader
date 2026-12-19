// Content script (ISOLATED world) — injects per-post download buttons and publishes the
// live OnlyFans signing config into the shared DOM for swap-drm.js (world:"MAIN").
(function () {
  const isTarget = () => window.location.hostname.includes('onlyfans');

  // Fetch the live OnlyFans signing config (rotates ~hourly) via the background service
  // worker, which runs under the extension's origin + host_permissions and is therefore NOT
  // CORS-blocked (a content script's own fetch is page-origin and IS blocked).
  function publishDrmConfig() {
    // If the extension was reloaded while this page stayed open, the OLD content-script
    // instance's chrome.runtime is "invalidated" — its sendMessage throws. Guard and let
    // the retry loop re-publish once the context is live.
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
    if (isTarget()) publishDrmConfig();
    observePosts();
  });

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
  console.log("[personal-downloader] content.js build cleanup-1");

  function pollProgress(prefix, mbProgress) {
    return setInterval(() => {
      chrome.runtime.sendMessage({ action: 'get-progress' }, (r) => {
        if (!r || !r.ok || !r.progress || !r.progress.phase || r.progress.phase === 'done') return;
        const p = r.progress;
        const txt = p.pct ? (p.pct + '% (' + (p.done / 1048576).toFixed(0) + '/' + (p.total ? (p.total / 1048576).toFixed(0) : '?') + ' MB)')
          : (p.phase === 'decrypting' ? 'decrypting…' : p.phase);
        pdToast(prefix + p.phase + " " + txt);
      });
    }, 1000);
  }

  function downloadMedia(media, btn) {
    console.log('[personal-downloader] Downloading media:', media.type);
    const postEl = media.postEl || (media.element && media.element.closest('div[id^="postId_"]'));
    const postId = postEl && postEl.id ? postEl.id.replace('postId_', '') : null;
    if (media.type === 'video' || postId) {
      console.log('[personal-downloader] DRM download for postId=' + postId);
      pdToast("DRM: post " + postId + " …");
      let resolved = null;
      const timer = setTimeout(() => { window.removeEventListener('message', onMsg); console.error('[personal-downloader] timeout'); pdToast("TIMEOUT: post " + postId, 0); }, 90000);
      function onMsg(ev) {
        if (ev.source !== window || !ev.data) return;
        if (ev.data.postId && String(ev.data.postId) !== String(postId)) return;
        // phase 1: resolution result
        if (ev.data.pdCmdResult === 'resolved') {
          resolved = ev.data;
          console.log('[personal-downloader] resolved post', postId, 'mediaId=' + resolved.mediaId, 'dash=' + (resolved.dashUrl ? resolved.dashUrl.slice(0, 70) : null), 'plain=' + (resolved.plainUrl ? resolved.plainUrl.slice(0, 70) : null), 'err=' + resolved.resolveErr);
          if (resolved.plainUrl) {
            clearTimeout(timer); window.removeEventListener('message', onMsg);
            const pvP = pollProgress("Download: ");
            chrome.runtime.sendMessage({ action: "plain-download", url: resolved.plainUrl, mediaJson: resolved.mediaJson || null, mediaId: resolved.mediaId, postId: postId },
              (resp) => { clearInterval(pvP); console.log("[personal-downloader] plain download:", resp); pdToast(resp && resp.ok ? "OK plain video media " + resolved.mediaId + " (" + (resp.bytes || 0) + " bytes)" : "PLAIN ERR: " + ((resp && resp.error) || "no response"), 10000); });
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
            window.postMessage({ pdCmd: 'license', postId: postId, path: resolved.path, dashUrl: resolved.dashUrl, mediaId: resolved.mediaId, challengeB64: r.challengeB64 }, '*');
          });
          return;
        }
        // phase 2: license result
        if (ev.data.pdCmdResult === 'license') {
          clearTimeout(timer); window.removeEventListener('message', onMsg);
          const { b64, challengeB64, dashUrl, mediaId, resolveErr } = ev.data;
          console.log("[personal-downloader] license b64len=" + (b64 ? b64.length : 0) + " mediaId=" + mediaId + " err=" + resolveErr);
          if (!b64) { console.error('[personal-downloader] no license b64', resolveErr || ''); pdToast("ERR no license: " + (resolveErr || "see console"), 0); return; }
          const pv = pollProgress("DRM: ");
          chrome.runtime.sendMessage({ action: 'drm-download', licenseB64: b64, challengeB64: challengeB64, dashUrl: dashUrl, mediaId: mediaId, postId: postId },
            (resp) => { clearInterval(pv); console.log('[personal-downloader] DRM download:', resp); if (!resp || !resp.ok) pdToast("HELPER ERR: " + ((resp && resp.error) || "no response"), 0); else pdToast("OK " + (resp.bytes || 0) + " bytes key=" + resp.key + (resp.src ? " [" + resp.src + "]" : "") + "\n(browser download starting…)", 12000); });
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
    chrome.runtime.sendMessage({
      action: 'download',
      url: url,
      filename: filename,
      type: 'video',
      cookies: document.cookie
    }, response => {
      console.log('[personal-downloader] Download started:', response);
    });
  }
})();
