(function() {
  const m = () => window.location.hostname.includes("onlyfans");
  function g() {
    try {
      if (!chrome || !chrome.runtime || !chrome.runtime.id) {
        console.warn("[personal-downloader] extension context not ready yet; retrying config publish");
        return;
      }
      chrome.runtime.sendMessage({ action: "get-drm-config" }, (e) => {
        if (chrome.runtime.lastError) {
          console.warn("[personal-downloader] DRM config message failed:", chrome.runtime.lastError.message);
          return;
        }
        e && e.ok && e.config ? (document.documentElement.dataset.pdConfig = JSON.stringify(e.config), console.log("[personal-downloader] DRM config published to DOM (prefix=" + (e.config.start || e.config.prefix) + ")")) : console.warn("[personal-downloader] DRM config fetch failed:", e && e.error);
      });
    } catch (e) {
      console.warn("[personal-downloader] publishDrmConfig error (context invalidated?):", e && e.message);
    }
  }
  if (m()) {
    g();
    const e = setInterval(() => {
      if (document.documentElement.dataset.pdConfig) {
        clearInterval(e);
        return;
      }
      g();
    }, 3e3);
    setTimeout(() => clearInterval(e), 5 * 60 * 1e3);
  }
  setInterval(() => {
    m() && g();
  }, 5 * 60 * 1e3), document.addEventListener("DOMContentLoaded", () => {
    console.log("[personal-downloader] Content script loaded"), m() && g(), I();
  });
  function w(e) {
    const t = x(e);
    if (t.length === 0) return;
    let o = e.querySelector(".b-post__tools");
    if (!o)
      o = document.createElement("div"), o.className = "download-group", o.style.cssText = "margin-top: 10px; display: flex; gap: 8px;", e.appendChild(o);
    else {
      if (o.querySelector(".download-group")) return;
      const n = document.createElement("div");
      n.className = "download-group", n.style.cssText = "display: flex; gap: 8px;", o.appendChild(n), o = n;
    }
    t.forEach((n) => {
      const l = E(n);
      o.appendChild(l);
    }), console.log("[personal-downloader] Injected download button for post");
  }
  function E(e) {
    const t = document.createElement("button");
    return t.textContent = e.type === "video" ? "⬇ Download video" : "⬇ Download", t.style.cssText = `
      padding: 6px 12px;
      background: #2196f3;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 12px;
    `, t.addEventListener("click", () => M(e)), t;
  }
  function x(e) {
    const t = [], o = /* @__PURE__ */ new Set(), n = Array.from(e.querySelectorAll("video"));
    return n.forEach((l) => {
      t.push({ type: "video", element: l, postEl: e });
    }), e.querySelectorAll("img").forEach((l) => {
      if (!l.src || !(l.width > 100)) return;
      const r = l.src.split("?")[0];
      if (!o.has(r)) {
        if (n.length) {
          let a = l.parentElement;
          for (; a && a !== e; ) {
            if (a.contains(n[0])) return;
            a = a.parentElement;
          }
        }
        o.add(r), /_frame_0\.(jpe?g|png|webp)/i.test(r) ? t.push({ type: "video", element: l, postEl: e }) : t.push({ type: "photo", url: l.src, element: l });
      }
    }), t;
  }
  function f() {
    const e = document.querySelectorAll('div[id^="postId_"]');
    if (e.length === 0) {
      document.querySelectorAll(".b-post, .post, .onlyfans-post").forEach((t) => {
        t.querySelector(".download-group") || w(t);
      });
      return;
    }
    e.forEach((t) => {
      t.querySelector(".download-group") || w(t);
    });
  }
  function I() {
    f();
    const e = new IntersectionObserver((o) => {
      o.forEach((n) => {
        n.isIntersecting && !n.target.querySelector(".download-group") && (w(n.target), e.unobserve(n.target));
      });
    }, { rootMargin: "200px 0px" });
    new MutationObserver((o) => {
      o.forEach((n) => {
        n.addedNodes.forEach((l) => {
          l.nodeType === 1 && (l.id && l.id.startsWith("postId_") ? e.observe(l) : l.querySelectorAll && l.querySelectorAll('div[id^="postId_"]').forEach((r) => e.observe(r)));
        });
      });
    }).observe(document.body, { childList: !0, subtree: !0 }), window.addEventListener("popstate", f), window.addEventListener("pushstate", f), window.addEventListener("replacestate", f);
  }
  function d(e, t) {
    let o = document.getElementById("pd-toast");
    o || (o = document.createElement("div"), o.id = "pd-toast", o.style.cssText = "position:fixed;z-index:2147483647;top:12px;right:12px;max-width:420px;background:#111;color:#fff;font:12px/1.5 monospace;padding:10px 12px;border-radius:8px;box-shadow:0 4px 16px rgba(0,0,0,.4);white-space:pre-wrap", document.body.appendChild(o)), o.textContent = e, o.style.display = "block", clearTimeout(o._t), t && (o._t = setTimeout(() => {
      o.style.display = "none";
    }, t));
  }
  console.log("[personal-downloader] content.js build cleanup-1");
  function v(e, t) {
    return setInterval(() => {
      chrome.runtime.sendMessage({ action: "get-progress" }, (o) => {
        if (!o || !o.ok || !o.progress || !o.progress.phase || o.progress.phase === "done") return;
        const n = o.progress, l = n.pct ? n.pct + "% (" + (n.done / 1048576).toFixed(0) + "/" + (n.total ? (n.total / 1048576).toFixed(0) : "?") + " MB)" : n.phase === "decrypting" ? "decrypting…" : n.phase;
        d(e + n.phase + " " + l);
      });
    }, 1e3);
  }
  function M(e, t) {
    console.log("[personal-downloader] Downloading media:", e.type);
    const o = e.postEl || e.element && e.element.closest('div[id^="postId_"]'), n = o && o.id ? o.id.replace("postId_", "") : null;
    if (e.type === "video" || n) {
      let u = function(c) {
        if (!(c.source !== window || !c.data) && !(c.data.postId && String(c.data.postId) !== String(n))) {
          if (c.data.pdCmdResult === "resolved") {
            if (r = c.data, console.log("[personal-downloader] resolved post", n, "mediaId=" + r.mediaId, "dash=" + (r.dashUrl ? r.dashUrl.slice(0, 70) : null), "plain=" + (r.plainUrl ? r.plainUrl.slice(0, 70) : null), "err=" + r.resolveErr), r.plainUrl) {
              clearTimeout(a), window.removeEventListener("message", u);
              const s = v("Download: ");
              chrome.runtime.sendMessage(
                { action: "plain-download", url: r.plainUrl, mediaJson: r.mediaJson || null, mediaId: r.mediaId, postId: n },
                (p) => {
                  clearInterval(s), console.log("[personal-downloader] plain download:", p), d(p && p.ok ? "OK plain video media " + r.mediaId + " (" + (p.bytes || 0) + " bytes)" : "PLAIN ERR: " + (p && p.error || "no response"), 1e4);
                }
              );
              return;
            }
            if (!r.dashUrl) {
              if (clearTimeout(a), window.removeEventListener("message", u), e.type === "photo" && e.url) {
                console.log("[personal-downloader] photo fallback for post " + n), y(e.url, "jpg");
                return;
              }
              console.error("[personal-downloader] no dashUrl", r.resolveErr || ""), d("ERR resolve: " + (r.resolveErr || "no dashUrl"), 0);
              return;
            }
            d("DRM: getting challenge for media " + r.mediaId + " …"), chrome.runtime.sendMessage({ action: "get-challenge", dashUrl: r.dashUrl }, (s) => {
              if (console.log("[personal-downloader] challenge:", s && s.ok ? "ok len=" + (s.challengeB64 || "").length + " kid=" + s.kid : s), !s || !s.ok) {
                clearTimeout(a), window.removeEventListener("message", u), d("CHALLENGE ERR: " + (s && s.error || "no response"), 0);
                return;
              }
              window.postMessage({ pdCmd: "license", postId: n, path: r.path, dashUrl: r.dashUrl, mediaId: r.mediaId, challengeB64: s.challengeB64 }, "*");
            });
            return;
          }
          if (c.data.pdCmdResult === "license") {
            clearTimeout(a), window.removeEventListener("message", u);
            const { b64: s, challengeB64: p, dashUrl: R, mediaId: b, resolveErr: h } = c.data;
            if (console.log("[personal-downloader] license b64len=" + (s ? s.length : 0) + " mediaId=" + b + " err=" + h), !s) {
              console.error("[personal-downloader] no license b64", h || ""), d("ERR no license: " + (h || "see console"), 0);
              return;
            }
            const D = v("DRM: ");
            chrome.runtime.sendMessage(
              { action: "drm-download", licenseB64: s, challengeB64: p, dashUrl: R, mediaId: b, postId: n },
              (i) => {
                clearInterval(D), console.log("[personal-downloader] DRM download:", i), !i || !i.ok ? d("HELPER ERR: " + (i && i.error || "no response"), 0) : d("OK " + (i.bytes || 0) + " bytes key=" + i.key + (i.src ? " [" + i.src + "]" : "") + `
(browser download starting…)`, 12e3);
              }
            );
          }
        }
      };
      var l = u;
      console.log("[personal-downloader] DRM download for postId=" + n), d("DRM: post " + n + " …");
      let r = null;
      const a = setTimeout(() => {
        window.removeEventListener("message", u), console.error("[personal-downloader] timeout"), d("TIMEOUT: post " + n, 0);
      }, 9e4);
      window.addEventListener("message", u), window.postMessage({ pdCmd: "license", postId: n }, "*");
    } else e.type === "photo" && y(e.url, "jpg");
  }
  function y(e, t) {
    const o = `download-${Date.now()}.${t}`;
    chrome.runtime.sendMessage({
      action: "download",
      url: e,
      filename: o,
      type: "video",
      cookies: document.cookie
    }, (n) => {
      console.log("[personal-downloader] Download started:", n);
    });
  }
})();
