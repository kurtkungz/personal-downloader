const a = /* @__PURE__ */ new Map();
chrome.downloads.onChanged.addListener((r) => {
  if (!r.state || r.state.current !== "complete") return;
  const n = a.get(r.id);
  if (!n) return;
  a.delete(r.id);
  const o = /\/file\/([^?]+)$/.exec(n);
  if (!o) return;
  const e = decodeURIComponent(o[1]).split("/").pop();
  fetch("http://127.0.0.1:8798/cleanup?name=" + encodeURIComponent(e)).then((t) => t.json()).then((t) => console.log("[personal-downloader] cleanup", e, t)).catch((t) => console.warn("[personal-downloader] cleanup failed", t.message));
});
chrome.runtime.onMessage.addListener((r, n, o) => {
  switch (r.action) {
    case "download":
      return c(r, o), !0;
    case "get-progress":
      return fetch("http://127.0.0.1:8798/progress").then((e) => e.json()).then((e) => o({ ok: !0, progress: e })).catch((e) => o({ ok: !1, error: e.message })), !0;
    case "get-challenge":
      return fetch("http://127.0.0.1:8798/challenge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dashUrl: r.dashUrl })
      }).then((e) => e.json()).then((e) => o(e)).catch((e) => o({ ok: !1, error: e.message })), !0;
    case "plain-download":
      return fetch("http://127.0.0.1:8798/plain-download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: r.url, mediaId: r.mediaId || null, postId: r.postId || null, diag: r.mediaJson || null })
      }).then((e) => e.json()).then((e) => {
        if (!e.ok) return o({ ok: !1, error: e.error || "helper plain failed" });
        chrome.downloads.download(
          { url: e.url, filename: "of-" + (r.mediaId || r.postId || "video") + ".mp4", saveAs: !1 },
          (t) => {
            t && a.set(t, e.url), o({ ok: !!t && !chrome.runtime.lastError, downloadId: t, key: e.kind, bytes: e.bytes, url: e.url, error: chrome.runtime.lastError ? chrome.runtime.lastError.message : null });
          }
        );
      }).catch((e) => o({ ok: !1, error: String(e) })), !0;
    case "drm-download":
      return fetch("http://127.0.0.1:8798/drm-download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ licenseB64: r.licenseB64, challengeB64: r.challengeB64, dashUrl: r.dashUrl || null, mediaId: r.mediaId || null, postId: r.postId || null, resolveErr: r.resolveErr || null })
      }).then((e) => e.json()).then((e) => {
        if (!e.ok) {
          o(e);
          return;
        }
        chrome.downloads.download(
          { url: e.url, filename: "of-" + (r.mediaId || r.postId || "video") + "-decrypted.mp4", saveAs: !1 },
          (t) => {
            t && a.set(t, e.url), o({ ok: !0, downloadId: t, key: e.key, bytes: e.bytes, url: e.url, src: e.src || null, error: e.error || null });
          }
        );
      }).catch((e) => o({ ok: !1, error: e.message })), !0;
    case "get-drm-config":
      return s().then((e) => o({ ok: !0, config: e })).catch((e) => o({ ok: !1, error: e.message })), !0;
    default:
      o({ ok: !1, error: "Unknown action" });
  }
});
async function s() {
  const r = Date.now(), n = [
    "https://raw.githubusercontent.com/Fanclan/OnlyFans-Dynamic-Rules/main/rules.json?ts=" + r,
    "https://raw.githubusercontent.com/amotrak/onlyfans-deobfuscator/main/dynamic-rules.json?ts=" + r
  ];
  for (const o of n)
    try {
      const e = await fetch(o, { cache: "no-store" });
      if (!e.ok) continue;
      const t = await e.json();
      if (t && t.static_param && (t.format || t.prefix != null && t.suffix != null)) return t;
    } catch {
    }
  throw new Error("all rule sources failed");
}
async function c(r, n) {
  try {
    console.log("[personal-downloader] Downloading:", r.url);
    const o = { "User-Agent": navigator.userAgent };
    r.cookies && (o.Cookie = r.cookies);
    const e = await fetch(r.url, { headers: o });
    if (!e.ok) throw new Error(`HTTP ${e.status}`);
    const t = await i(await e.blob());
    chrome.downloads.download({
      url: `data:application/octet-stream;base64,${t}`,
      filename: r.filename || "download",
      saveAs: !1,
      conflictAction: "uniquify"
    }, (l) => {
      console.log("[personal-downloader] Download started, id:", l), n({ status: "success", downloadId: l });
    });
  } catch (o) {
    console.error("[personal-downloader] Download failed:", o), n({ status: "error", error: o.message });
  }
}
function i(r) {
  return new Promise((n, o) => {
    const e = new FileReader();
    e.onloadend = () => n(e.result.split(",")[1]), e.onerror = o, e.readAsDataURL(r);
  });
}
