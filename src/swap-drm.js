// swap-drm.js — MAIN-WORLD helper (loaded as a world:"MAIN" content script in manifest).
// Signs OnlyFans API requests, resolves a clicked post (DRM metadata or plain video URL),
// and performs the Widevine license POST in-page so the user's session/cookies stay untouched.
(function () {
  if (window.__swapDrmArmed) return;
  window.__swapDrmArmed = true;

  const ofFetch = window.fetch;
  const CFG_URL = "https://raw.githubusercontent.com/Fanclan/OnlyFans-Dynamic-Rules/main/rules.json";
  // Used only if content.js failed to publish the live config (rules rotate ~hourly).
  const CFG_FALLBACK = {
    static_param: "oSIxoXh1GzAwcIghMnXUtvhOGUf30Qse",
    app_token: "33d57ade8c02dbc5a333db99ff9ae26a",
    checksum_constant: -556,
    checksum_indexes: [0,2,3,4,5,5,6,7,8,9,9,10,11,13,15,17,18,21,21,21,24,24,25,26,26,26,26,27,28,34,36,39],
    format: "69750:{}:{:x}:6b22cb2d",
  };
  const APP_TOKEN_DEFAULT = "33d57ade8c02dbc5a333db99ff9ae26a";

  // ---- live signing config (published to the DOM by content.js via background fetch) ----
  function finishCfg(cfg) {
    if (!cfg.format && cfg.prefix != null && cfg.suffix != null) {
      cfg.format = cfg.prefix + ":{}:{:x}:" + cfg.suffix;
    }
    if (!cfg.static_param || !cfg.format) return null;
    cfg.app_token = cfg.app_token || cfg["app-token"] || APP_TOKEN_DEFAULT;
    return cfg;
  }
  let _cfg = null, _cfgTs = 0;
  async function getConfig(force) {
    if (_cfg && !force && Date.now() - _cfgTs < 30000) return _cfg;
    const dom = document.documentElement;
    if (dom && dom.dataset.pdConfig) {
      try {
        const cfg = finishCfg(JSON.parse(dom.dataset.pdConfig));
        if (cfg) { _cfg = cfg; _cfgTs = Date.now(); return cfg; }
      } catch (e) { console.warn("[swap-drm] DOM config parse failed:", e.message); }
    }
    let cfg = null;
    try {
      const r = await ofFetch(CFG_URL + "?ts=" + Date.now(), { headers: { accept: "application/json" }, cache: "no-store" });
      if (r.ok) cfg = finishCfg(await r.json());
    } catch (e) { console.warn("[swap-drm] direct config fetch failed:", e.message); }
    if (!cfg) cfg = finishCfg(Object.assign({}, CFG_FALLBACK));
    _cfg = cfg; _cfgTs = Date.now();
    return cfg;
  }

  // sign = format.replace("{}", SHA1_hex).replace("{:x}", hex(abs(checksum)))
  // SHA1 is over  static_param \n time \n path \n user-id   (NOT the body)
  async function signPath(path, userId) {
    const cfg = await getConfig();
    const time = Math.round(Date.now());
    const a = [cfg.static_param, String(time), path, String(userId || "")].join("\n");
    const s = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(a));
    const c = Array.from(new Uint8Array(s)).map(b => b.toString(16).padStart(2, "0")).join("");
    const l = c.split("").map(ch => ch.charCodeAt(0));
    const f = (cfg.checksum_indexes || []).reduce((acc, i) => acc + (l[i] || 0), 0) + (cfg.checksum_constant || 0);
    const sign = cfg.format.replace("{}", c).replace("{:x}", Math.abs(f).toString(16));
    return { time: String(time), sign, cfg };
  }

  function toB64(buf) {
    const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
    let out = "";
    for (let i = 0; i < bytes.length; i += 0x8000) out += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(out);
  }
  function pickHeader(h, name) {
    if (!h) return "";
    const want = name.toLowerCase();
    for (const k in h) if (k.toLowerCase() === want && h[k] != null) return String(h[k]);
    return "";
  }

  // ---- post / media resolution ----
  function drmOf(m) {
    if (!m) return null;
    if (m.drm && m.drm.manifest) return m.drm;
    if (m.files && m.files.drm && m.files.drm.manifest) return m.files.drm;
    return null;
  }
  function signedDash(m, drm, postId) {
    const sig = (drm.signature && drm.signature.dash) || {};
    const base = drm.manifest.dash;
    const sep = base.indexOf("?") >= 0 ? "&" : "?";
    const url = base + sep + "Policy=" + encodeURIComponent(sig["CloudFront-Policy"] || "")
      + "&Signature=" + encodeURIComponent(sig["CloudFront-Signature"] || "")
      + "&Key-Pair-Id=" + encodeURIComponent(sig["CloudFront-Key-Pair-Id"] || "");
    return {
      mediaId: m.id, dashUrl: url, plainUrl: null, mediaJson: JSON.stringify(m).slice(0, 8000),
      licensePath: "/api2/v2/users/media/" + m.id + "/drm/post/" + postId + "?type=widevine",
      policyShort: /\.\.\./.test(sig["CloudFront-Policy"] || ""),
    };
  }
  async function resolvePost(postId) {
    const userId = localStorage.getItem("userId") || localStorage.getItem("user_id") || "";
    const xbc = localStorage.getItem("bcTokenSha") || "";
    const cfg = await getConfig();
    const getJson = async (path) => {
      const { time, sign } = await signPath(path, userId);
      const headers = { accept: "application/json, text/plain, */*", "app-token": cfg.app_token, "user-id": userId, time, sign };
      if (xbc) headers["x-bc"] = xbc;
      const r = await ofFetch("https://onlyfans.com" + path, { headers });
      const raw = await r.text();
      if (!r.ok) throw new Error("GET " + path + " -> " + r.status + " " + raw.slice(0, 120).replace(/\s+/g, " "));
      return JSON.parse(raw);
    };
    const findDrm = (j, wantPostId) => {
      const list = j.media || (j.data && j.data.media) || [];
      for (const m of list) { const d = drmOf(m); if (d && d.manifest) return { m, d }; }
      if (j.posts && wantPostId) {
        const p = j.posts.find(p => String(p.id) === String(wantPostId));
        if (p) for (const m of (p.media || [])) { const d = drmOf(m); if (d && d.manifest) return { m, d }; }
      }
      return null;
    };
    let found = null, authorId = null, lastErr = null, logs = [];
    for (const path of ["/api2/v2/posts/" + postId, "/api2/v2/posts/" + postId + "?skip_users=all"]) {
      try {
        const j = await getJson(path);
        if (j.author && j.author.id) authorId = j.author.id;
        const f = findDrm(j, postId);
        logs.push(path + " media=" + ((j.media || []).length) + " drm=" + !!f);
        if (f) { found = f; if (!/\.\.\./.test(((f.d.signature || {}).dash || {})["CloudFront-Policy"] || "")) break; }
      } catch (e) { lastErr = e.message; logs.push(path + " ERR " + e.message); }
    }
    // single-post responses may carry an abbreviated CloudFront policy ("...") -> try the author's feed
    if ((!found || /\.\.\./.test(((found.d.signature || {}).dash || {})["CloudFront-Policy"] || "")) && authorId) {
      for (const off of [0, 10, 20]) {
        const path = "/api2/v2/users/" + authorId + "/posts?limit=10&offset=" + off + "&order=publish_date_desc&skip_users=all";
        try {
          const j = await getJson(path);
          const f = findDrm(j, postId);
          logs.push("feed@" + off + " posts=" + ((j.posts || []).length) + " drm=" + !!f);
          if (f) { found = f; if (!/\.\.\./.test(((f.d.signature || {}).dash || {})["CloudFront-Policy"] || "")) break; }
        } catch (e) { logs.push("feed@" + off + " ERR " + e.message); }
      }
    }
    if (found) {
      const res = signedDash(found.m, found.d, postId);
      console.log("[swap-drm] post " + postId + " -> DRM media " + res.mediaId + " policyShort=" + res.policyShort + " [" + logs.join(" | ") + "]");
      return res;
    }
    // no DRM anywhere: plain video URL (highest-quality source first)
    const j = await getJson("/api2/v2/posts/" + postId);
    const list = j.media || (j.data && j.data.media) || [];
    const videos = list.filter(m => m.type === "video");
    for (const m of videos) {
      const scored = [];
      const add = (u, score) => { if (typeof u === "string" && /^https?:\/\//.test(u)) scored.push({ u, score }); };
      if (m.videoSources && typeof m.videoSources === "object") {
        for (const k of Object.keys(m.videoSources)) {
          const n = parseInt(k, 10);
          add(m.videoSources[k], Number.isFinite(n) ? n : 0);
        }
      }
      if (m.files) {
        const scores = { full: 10000, source: 12000, "720": 720, "720p": 720, "1080": 1080, "1080p": 1080 };
        for (const k of Object.keys(scores)) {
          const f = m.files[k];
          if (typeof f === "string") add(f, scores[k]);
          else if (f && typeof f === "object") add(f.url, scores[k]);
        }
      }
      // keep mp4/m3u8 only, drop thumbnails; dedupe
      const uniq = [];
      const seenU = new Set();
      for (const it of scored.sort((x, y) => y.score - x.score)) {
        if (seenU.has(it.u)) continue;
        if (/_frame_0|150x150|760x428|960x960/.test(it.u) || /\.(jpe?g|png|webp)(\?|$)/i.test(it.u)) continue;
        seenU.add(it.u); uniq.push(it.u);
      }
      const mp4 = uniq.filter(u => /\.mp4(\?|$)|\/mp4\//i.test(u));
      const chosenUrl = mp4[0] || uniq.find(u => /\.m3u8/i.test(u)) || uniq[0] || null;
      if (chosenUrl) return { mediaId: m.id, dashUrl: null, plainUrl: chosenUrl, mediaJson: JSON.stringify(m).slice(0, 8000), licensePath: null };
    }
    throw new Error("no drm + no video url in post " + postId + " (media=" + list.length + "; " + logs.join(" | ") + ")" + (lastErr ? " lastErr=" + lastErr : ""));
  }

  // ---- signed license POST (in-page, cookies attach) ----
  async function buildSigned(url, origHeaders, challengeB64) {
    const cfg = await getConfig(true);
    const path = url.replace(/^https?:\/\/[^/]+/, "");
    const userId = pickHeader(origHeaders, "user-id") || localStorage.getItem("userId") || localStorage.getItem("user_id") || "";
    const time = Math.round(Date.now());
    const a = [cfg.static_param, String(time), path, String(userId)].join("\n");
    const s = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(a));
    const c = Array.from(new Uint8Array(s)).map(b => b.toString(16).padStart(2, "0")).join("");
    const l = c.split("").map(ch => ch.charCodeAt(0));
    const f = (cfg.checksum_indexes || []).reduce((acc, i) => acc + (l[i] || 0), 0) + (cfg.checksum_constant || 0);
    const sign = cfg.format.replace("{}", c).replace("{:x}", Math.abs(f).toString(16));
    const headers = {
      Accept: "application/json, text/plain, */*",
      "Content-Type": "application/octet-stream",
      "x-bc": pickHeader(origHeaders, "x-bc") || localStorage.getItem("bcTokenSha") || "",
      "app-token": cfg.app_token,
      "user-id": userId,
      time: String(time),
      sign,
    };
    const xofrev = pickHeader(origHeaders, "x-of-rev"); if (xofrev) headers["x-of-rev"] = xofrev;
    const xhash = pickHeader(origHeaders, "x-hash"); if (xhash) headers["x-hash"] = xhash;
    const bodyBytes = challengeB64 ? Uint8Array.from(atob(challengeB64), ch => ch.charCodeAt(0)) : null;
    return { headers, bodyBytes, time, sign, path, userId };
  }

  async function pdGetLicense(path, challengeB64) {
    const userId = localStorage.getItem("userId") || localStorage.getItem("user_id") || "";
    const xbc = localStorage.getItem("bcTokenSha") || "";
    const built = await buildSigned("https://onlyfans.com" + path, { "user-id": userId, "x-bc": xbc }, challengeB64);
    const resp = await ofFetch("https://onlyfans.com" + path, { method: "POST", headers: built.headers, body: built.bodyBytes });
    const b64 = toB64(await resp.arrayBuffer());
    if (!resp.ok) throw new Error("license POST " + resp.status);
    return b64;
  }

  // ---- bridge for the content-script download button ----
  // content.js posts {pdCmd:"license"}; we resolve the post, then sign + POST the license
  // with the challenge supplied by the local helper.
  window.addEventListener("message", (ev) => {
    if (ev.source !== window || !ev.data || ev.data.pdCmd !== "license") return;
    (async () => {
      const postId = ev.data.postId || null;
      // phase 2: content script fetched a per-media challenge from the local helper; sign + POST license
      if (ev.data.challengeB64 && ev.data.path) {
        let b64 = null, err = null;
        try { b64 = await pdGetLicense(ev.data.path, ev.data.challengeB64); }
        catch (e) { err = e.message; console.error("[swap-drm] pdGetLicense failed", e.message); }
        window.postMessage({ pdCmdResult: "license", b64, challengeB64: ev.data.challengeB64, dashUrl: ev.data.dashUrl || null, plainUrl: null, mediaId: ev.data.mediaId || null, postId, path: ev.data.path, resolveErr: err }, "*");
        return;
      }
      // phase 1: resolve post only (no license yet)
      let path = null, dashUrl = null, mediaId = null, plainUrl = null, mediaJson = null, resolveErr = null;
      if (postId) {
        try {
          const r = await resolvePost(postId);
          path = r.licensePath; dashUrl = r.dashUrl; mediaId = r.mediaId; plainUrl = r.plainUrl; mediaJson = r.mediaJson;
        } catch (e) {
          resolveErr = e.message;
        }
      }
      window.postMessage({ pdCmdResult: "resolved", plainUrl, mediaJson, dashUrl, mediaId, postId, path, resolveErr }, "*");
    })();
  });
})();
