let g = {};
const d = /* @__PURE__ */ new Map();
chrome.downloads.onChanged.addListener((t) => {
  if (!t.state || t.state.current !== "complete") return;
  const r = d.get(t.id);
  if (!r) return;
  d.delete(t.id);
  const o = /\/file\/([^?]+)$/.exec(r);
  if (!o) return;
  const e = decodeURIComponent(o[1]).split("/").pop();
  fetch("http://127.0.0.1:8798/cleanup?name=" + encodeURIComponent(e)).then((n) => n.json()).then((n) => console.log("[personal-downloader] cleanup", e, n)).catch((n) => console.warn("[personal-downloader] cleanup failed", n.message));
});
chrome.runtime.onMessage.addListener((t, r, o) => {
  switch (t.action) {
    case "download":
      return U(t, o), !0;
    case "download-hls":
      return w(t, o), !0;
    case "get-status":
      o({ status: "unknown" });
      break;
    case "auth-captured":
      g[t.platform] = t.cookies, o({ ok: !0 });
      break;
    case "pd-relay":
      return fetch("http://127.0.0.1:8799/" + t.kind, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(t.payload)
      }).then(() => o({ ok: !0 })).catch((e) => o({ ok: !1, error: e.message })), !0;
    case "get-progress":
      return fetch("http://127.0.0.1:8798/progress").then((e) => e.json()).then((e) => o({ ok: !0, progress: e })).catch((e) => o({ ok: !1, error: e.message })), !0;
    case "get-challenge":
      return fetch("http://127.0.0.1:8798/challenge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dashUrl: t.dashUrl })
      }).then((e) => e.json()).then((e) => o(e)).catch((e) => o({ ok: !1, error: e.message })), !0;
    case "plain-download":
      return fetch("http://127.0.0.1:8798/plain-download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: t.url, mediaId: t.mediaId || null, postId: t.postId || null, diag: t.mediaJson || null })
      }).then((e) => e.json()).then((e) => {
        if (!e.ok) return o({ ok: !1, error: e.error || "helper plain failed" });
        chrome.downloads.download(
          { url: e.url, filename: "of-" + (t.mediaId || t.postId || "video") + ".mp4", saveAs: !1 },
          (n) => {
            n && d.set(n, e.url), o({ ok: !!n && !chrome.runtime.lastError, downloadId: n, key: e.kind, bytes: e.bytes, url: e.url, error: chrome.runtime.lastError ? chrome.runtime.lastError.message : null });
          }
        );
      }).catch((e) => o({ ok: !1, error: String(e) })), !0;
    case "drm-download":
      return fetch("http://127.0.0.1:8798/drm-download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ licenseB64: t.licenseB64, challengeB64: t.challengeB64, dashUrl: t.dashUrl || null, mediaId: t.mediaId || null, postId: t.postId || null, resolveErr: t.resolveErr || null })
      }).then((e) => e.json()).then((e) => {
        if (!e.ok) {
          o(e);
          return;
        }
        chrome.downloads.download(
          { url: e.url, filename: "of-" + (t.mediaId || t.postId || "video") + "-decrypted.mp4", saveAs: !1 },
          (n) => {
            n && d.set(n, e.url), o({ ok: !0, downloadId: n, key: e.key, bytes: e.bytes, url: e.url, src: e.src || null, error: e.error || null });
          }
        );
      }).catch((e) => o({ ok: !1, error: e.message })), !0;
    case "get-drm-config":
      return b().then((e) => o({ ok: !0, config: e })).catch((e) => o({ ok: !1, error: e.message })), !0;
    default:
      o({ ok: !1, error: "Unknown action" });
  }
});
async function b() {
  const t = Date.now(), r = [
    "https://raw.githubusercontent.com/Fanclan/OnlyFans-Dynamic-Rules/main/rules.json?ts=" + t,
    "https://raw.githubusercontent.com/amotrak/onlyfans-deobfuscator/main/dynamic-rules.json?ts=" + t
  ];
  for (const o of r)
    try {
      const e = await fetch(o, { cache: "no-store" });
      if (!e.ok) continue;
      const n = await e.json();
      if (n && n.static_param && (n.format || n.prefix != null && n.suffix != null)) return n;
    } catch {
    }
  throw new Error("all rule sources failed");
}
async function U(t, r) {
  try {
    console.log("[personal-downloader] Downloading:", t.url);
    const o = { "User-Agent": navigator.userAgent };
    if (t.cookies && (o.Cookie = t.cookies), t.url.includes(".m3u8") || t.type === "drm-video") {
      await w(t, r);
      return;
    }
    const e = await fetch(t.url, { headers: o });
    if (!e.ok) throw new Error(`HTTP ${e.status}`);
    const n = await e.blob(), a = await p(n), s = A(t.filename || "download"), c = `data:application/octet-stream;base64,${a}`;
    chrome.downloads.download({
      url: c,
      filename: t.filename || "download",
      saveAs: !1,
      conflictAction: "uniquify"
    }, (i) => {
      console.log("[personal-downloader] Download started, id:", i), r({ status: "success", downloadId: i });
    });
  } catch (o) {
    console.error("[personal-downloader] Download failed:", o), r({ status: "error", error: o.message });
  }
}
function A(t) {
  const r = t.split(".");
  return r.length > 1 ? r.pop() : "";
}
function p(t) {
  return new Promise((r, o) => {
    const e = new FileReader();
    e.onloadend = () => r(e.result.split(",")[1]), e.onerror = o, e.readAsDataURL(t);
  });
}
async function w(t, r) {
  try {
    console.log("[personal-downloader] HLS download:", t.url);
    const o = { "User-Agent": navigator.userAgent };
    t.cookies && (o.Cookie = t.cookies);
    const e = await fetch(t.url, { headers: o });
    if (!e.ok) throw new Error(`HTTP ${e.status} for manifest`);
    const n = await e.text(), a = v(n);
    console.log("[personal-downloader] Found", a.length, "segments");
    let s = null;
    a.keyUrl && (console.log("[personal-downloader] Downloading encryption key"), s = await (await fetch(a.keyUrl, { headers: o })).arrayBuffer());
    let c = new Uint8Array(0);
    for (let l = 0; l < a.urls.length; l++) {
      console.log(`[personal-downloader] Downloading segment ${l + 1}/${a.urls.length}`);
      let u = await (await fetch(a.urls[l], { headers: o })).arrayBuffer();
      s && (u = await C(u, s, new Uint8Array(16).fill(0)));
      const f = new Uint8Array(c.length + u.length);
      f.set(c), f.set(new Uint8Array(u), c.length), c = f;
    }
    const i = new Blob([c], { type: "video/mp4" }), y = await p(i), m = t.filename || `download-${Date.now()}.mp4`, k = `data:video/mp4;base64,${y}`;
    chrome.downloads.download({
      url: k,
      filename: m,
      saveAs: !1,
      conflictAction: "uniquify"
    }, (l) => {
      console.log("[personal-downloader] HLS download started, id:", l), r({ status: "success", downloadId: l });
    });
  } catch (o) {
    console.error("[personal-downloader] HLS download failed:", o), r({ status: "error", error: o.message });
  }
}
function v(t) {
  const r = t.split(`
`), o = { urls: [], keyUrl: null };
  let e = "";
  for (const n of r) {
    const a = n.trim();
    if (a.startsWith("#")) {
      if (a.includes("KEY:")) {
        const s = a.match(/URI="([^"]+)"/);
        s && (o.keyUrl = h(e, s[1]));
      }
    } else a && !a.startsWith("#EXT") && o.urls.push(h(e, a));
  }
  return o;
}
function h(t, r) {
  try {
    return new URL(r, t).toString();
  } catch {
    return r;
  }
}
async function C(t, r, o) {
  const e = await crypto.subtle.importKey(
    "raw",
    r,
    { name: "AES-CBC" },
    !1,
    ["decrypt"]
  );
  return await crypto.subtle.decrypt(
    { name: "AES-CBC", iv: o },
    e,
    t
  );
}
