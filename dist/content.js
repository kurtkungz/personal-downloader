(function() {
  const C = ["onlyfans", "fansly", "justforfans", "privacy"], v = () => {
    const e = window.location.hostname;
    return C.some((o) => e.includes(o));
  };
  function R() {
    try {
      chrome.storage.local.get("drmChallengeB64", (e) => {
        e && e.drmChallengeB64 && (document.documentElement.dataset.pdChallenge = e.drmChallengeB64, console.log("[personal-downloader] DRM challenge override published to DOM"));
      });
    } catch {
    }
  }
  function h() {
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
  if (v()) {
    h();
    const e = setInterval(() => {
      if (document.documentElement.dataset.pdConfig) {
        clearInterval(e);
        return;
      }
      h();
    }, 3e3);
    setTimeout(() => clearInterval(e), 5 * 60 * 1e3);
  }
  setInterval(() => {
    v() && h();
  }, 5 * 60 * 1e3), document.addEventListener("DOMContentLoaded", () => {
    console.log("[personal-downloader] Content script loaded"), v() && (D(), R(), h()), T();
  });
  function D() {
    if (document.getElementById("personal-downloader-injector")) return;
    const e = document.createElement("script");
    e.src = chrome.runtime.getURL("dist/injector.js"), e.id = "personal-downloader-injector", document.head.appendChild(e), console.log("[personal-downloader] Auth injector loaded");
  }
  function E(e) {
    const o = S(e);
    if (o.length === 0) return;
    let t = e.querySelector(".b-post__tools");
    if (!t)
      t = document.createElement("div"), t.className = "download-group", t.style.cssText = "margin-top: 10px; display: flex; gap: 8px;", e.appendChild(t);
    else {
      if (t.querySelector(".download-group")) return;
      const n = document.createElement("div");
      n.className = "download-group", n.style.cssText = "display: flex; gap: 8px;", t.appendChild(n), t = n;
    }
    o.forEach((n) => {
      const s = L(n);
      t.appendChild(s);
    }), console.log("[personal-downloader] Injected download button for post");
  }
  function L(e) {
    const o = document.createElement("button");
    return o.textContent = e.type === "video" ? "⬇ Download video" : "⬇ Download", o.style.cssText = `
      padding: 6px 12px;
      background: #2196f3;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 12px;
    `, o.addEventListener("click", () => U(e, o)), o;
  }
  function S(e) {
    const o = [], t = /* @__PURE__ */ new Set(), n = Array.from(e.querySelectorAll("video"));
    return n.forEach((s) => {
      o.push({ type: "video", element: s, postEl: e });
    }), e.querySelectorAll("img").forEach((s) => {
      if (!s.src || !(s.width > 100)) return;
      const g = s.src.split("?")[0];
      if (!t.has(g)) {
        if (n.length) {
          let r = s.parentElement;
          for (; r && r !== e; ) {
            if (r.contains(n[0])) return;
            r = r.parentElement;
          }
        }
        t.add(g), /_frame_0\.(jpe?g|png|webp)/i.test(g) ? o.push({ type: "video", element: s, postEl: e }) : o.push({ type: "photo", url: s.src, element: s });
      }
    }), o;
  }
  function w() {
    const e = document.querySelectorAll('div[id^="postId_"]');
    if (e.length === 0) {
      document.querySelectorAll(".b-post, .post, .onlyfans-post").forEach((o) => {
        o.querySelector(".download-group") || E(o);
      });
      return;
    }
    e.forEach((o) => {
      o.querySelector(".download-group") || E(o);
    });
  }
  function T() {
    w();
    const e = new IntersectionObserver((t) => {
      t.forEach((n) => {
        n.isIntersecting && !n.target.querySelector(".download-group") && (E(n.target), e.unobserve(n.target));
      });
    }, { rootMargin: "200px 0px" });
    new MutationObserver((t) => {
      t.forEach((n) => {
        n.addedNodes.forEach((s) => {
          s.nodeType === 1 && (s.id && s.id.startsWith("postId_") ? e.observe(s) : s.querySelectorAll && s.querySelectorAll('div[id^="postId_"]').forEach((g) => e.observe(g)));
        });
      });
    }).observe(document.body, { childList: !0, subtree: !0 }), window.addEventListener("popstate", w), window.addEventListener("pushstate", w), window.addEventListener("replacestate", w);
  }
  function i(e, o) {
    let t = document.getElementById("pd-toast");
    t || (t = document.createElement("div"), t.id = "pd-toast", t.style.cssText = "position:fixed;z-index:2147483647;top:12px;right:12px;max-width:420px;background:#111;color:#fff;font:12px/1.5 monospace;padding:10px 12px;border-radius:8px;box-shadow:0 4px 16px rgba(0,0,0,.4);white-space:pre-wrap", document.body.appendChild(t)), t.textContent = e, t.style.display = "block", clearTimeout(t._t), o && (t._t = setTimeout(() => {
      t.style.display = "none";
    }, o));
  }
  console.log("[personal-downloader] content.js build 11:02 pdver=5 toast-only-progress");
  function U(e, o) {
    console.log("[personal-downloader] Downloading media:", e.type);
    const t = e.postEl || e.element && e.element.closest('div[id^="postId_"]'), n = t && t.id ? t.id.replace("postId_", "") : null;
    if (e.type === "video" || n) {
      let k = function(c) {
        window.postMessage({ pdCmd: "license", postId: n, path: r.path, dashUrl: r.dashUrl, mediaId: r.mediaId, challengeB64: c }, "*");
      }, m = function(c) {
        if (!(c.source !== window || !c.data) && !(c.data.postId && String(c.data.postId) !== String(n))) {
          if (c.data.pdCmdResult === "resolved") {
            if (r = c.data, console.log("[personal-downloader] resolved post", n, "mediaId=" + r.mediaId, "dash=" + (r.dashUrl ? r.dashUrl.slice(0, 70) : null), "plain=" + (r.plainUrl ? r.plainUrl.slice(0, 70) : null), "err=" + r.resolveErr), r.plainUrl) {
              clearTimeout(y), window.removeEventListener("message", m);
              const l = o ? o.textContent : "", b = setInterval(() => {
                chrome.runtime.sendMessage({ action: "get-progress" }, (d) => {
                  if (!d || !d.ok || !d.progress || !d.progress.phase || d.progress.phase === "done") return;
                  const p = d.progress, f = (p.done / 1048576).toFixed(0), x = p.total ? (p.total / 1048576).toFixed(0) : "?", I = p.pct ? p.pct + "% (" + f + "/" + x + " MB)" : p.phase;
                  i("Download: " + p.phase + " " + I);
                });
              }, 1e3);
              chrome.runtime.sendMessage(
                { action: "plain-download", url: r.plainUrl, mediaJson: r.mediaJson || null, mediaId: r.mediaId, postId: n },
                (d) => {
                  clearInterval(b), o && (o.textContent = l), console.log("[personal-downloader] plain download:", d), i(d && d.ok ? "OK plain video media " + r.mediaId + " (" + (d.bytes || 0) + " bytes)" : "PLAIN ERR: " + (d && d.error || "no response"), 1e4);
                }
              );
              return;
            }
            if (!r.dashUrl) {
              if (clearTimeout(y), window.removeEventListener("message", m), e.type === "photo" && e.url) {
                console.log("[personal-downloader] photo fallback for post " + n), M(e.url, "jpg");
                return;
              }
              console.error("[personal-downloader] no dashUrl", r.resolveErr || ""), i("ERR resolve: " + (r.resolveErr || "no dashUrl"), 0);
              return;
            }
            i("DRM: getting challenge for media " + r.mediaId + " …"), chrome.runtime.sendMessage({ action: "get-challenge", dashUrl: r.dashUrl }, (l) => {
              if (console.log("[personal-downloader] challenge:", l && l.ok ? "ok len=" + (l.challengeB64 || "").length + " kid=" + l.kid : l), !l || !l.ok) {
                clearTimeout(y), window.removeEventListener("message", m), i("CHALLENGE ERR: " + (l && l.error || "no response"), 0);
                return;
              }
              k(l.challengeB64);
            });
            return;
          }
          if (c.data.pdCmdResult === "license") {
            clearTimeout(y), window.removeEventListener("message", m);
            const { b64: l, challengeB64: b, dashUrl: d, mediaId: p, resolveErr: f } = c.data;
            if (console.log("[personal-downloader] license b64len=" + (l ? l.length : 0) + " mediaId=" + p + " err=" + f), !l) {
              console.error("[personal-downloader] no license b64", f || ""), i("ERR no license: " + (f || "see console"), 0);
              return;
            }
            const x = o ? o.textContent : "", I = setInterval(() => {
              chrome.runtime.sendMessage({ action: "get-progress" }, (a) => {
                if (!a || !a.ok || !a.progress || !a.progress.phase) return;
                const u = a.progress, _ = (u.done / 1048576).toFixed(0), j = u.total ? (u.total / 1048576).toFixed(0) : "?", B = u.pct ? u.pct + "% (" + _ + "/" + j + " MB)" : u.phase === "decrypting" ? "decrypting…" : u.phase;
                i("DRM: " + u.phase + " " + B);
              });
            }, 1e3);
            chrome.runtime.sendMessage(
              { action: "drm-download", licenseB64: l, challengeB64: b, dashUrl: d, mediaId: p, postId: n, resolveErr: f || null },
              (a) => {
                clearInterval(I), o && (o.textContent = x), console.log("[personal-downloader] DRM download:", a), !a || !a.ok ? i("HELPER ERR: " + (a && a.error || "no response"), 0) : i("OK " + (a.bytes || 0) + " bytes key=" + a.key + (a.src ? " [" + a.src + "]" : "") + `
(browser download starting…)`, 12e3);
              }
            );
          }
        }
      };
      var s = k, g = m;
      console.log("[personal-downloader] DRM download for postId=" + n), i("DRM: post " + n + " …");
      let r = null;
      const y = setTimeout(() => {
        window.removeEventListener("message", m), console.error("[personal-downloader] timeout"), i("TIMEOUT: post " + n, 0);
      }, 9e4);
      window.addEventListener("message", m), window.postMessage({ pdCmd: "license", postId: n }, "*");
    } else e.type === "photo" && M(e.url, "jpg");
  }
  function M(e, o) {
    const t = `download-${Date.now()}.${o}`, n = document.cookie;
    chrome.runtime.sendMessage({
      action: "download",
      url: e,
      filename: t,
      type: "video",
      cookies: n
    }, (s) => {
      console.log("[personal-downloader] Download started:", s);
    });
  }
  window.addEventListener("message", (e) => {
    if (!(e.source !== window || !e.data || !e.data.__pdRelay))
      try {
        chrome.runtime.sendMessage({ action: "pd-relay", kind: e.data.__pdRelay, payload: e.data.payload }, () => {
          chrome.runtime.lastError;
        });
      } catch {
      }
  }), chrome.runtime.onMessage.addListener((e, o, t) => {
    switch (e.action) {
      case "get-media":
        t({ media: [] });
        break;
      case "get-cookies":
        t({ cookies: document.cookie });
        break;
      default:
        t({ ok: !1 });
    }
  });
})();
