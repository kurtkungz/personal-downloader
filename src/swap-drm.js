// swap-drm.js — MAIN-WORLD interceptor. Replicates the reference extension's
// license request EXACTLY: fetch the live signing config, recompute time+sign over
// [static_param, time, path, user-id] (the sign does NOT cover the body), swap the
// body to OUR device challenge, and send. This is what makes the LMS accept it —
// a naive body-swap leaves a stale sign (=> 400 "Getting license error").
//
//   dataset.pdSwap === "1"  -> RE-SIGN + swap body (default)
//   otherwise               -> CAPTURE the app's real request for diagnostics
(function () {
  if (window.__swapDrmArmed) return;
  window.__swapDrmArmed = true;

  const MY_CHALLENGE_B64 = __PD_CHALLENGE_B64__;
  const APP_CHALLENGE_B64 = __PD_APP_CHALLENGE_B64__;
  const RECV = "http://127.0.0.1:8799/";
  const CFG_URL = "https://raw.githubusercontent.com/Fanclan/OnlyFans-Dynamic-Rules/main/rules.json";
  // Fallback rules only used if the live fetch fails. These are OnlyFans's dynamic signing
  // rules as observed 2026-12-16 17:45Z (dynamicrule.com v33, revision 202612161732-dec2b45edf).
  // NOTE: the old StreamFork mirror (63556:...:6a7b05e3) was stale — see docs/STATUS-CORRECTION.md.
  const CFG_FALLBACK = {
    static_param: "oSIxoXh1GzAwcIghMnXUtvhOGUf30Qse",
    app_token: "33d57ade8c02dbc5a333db99ff9ae26a",
    checksum_constant: -556,
    checksum_indexes: [0,2,3,4,5,5,6,7,8,9,9,10,11,13,15,17,18,21,21,21,24,24,25,26,26,26,26,27,28,34,36,39],
    format: "69750:{}:{:x}:6b22cb2d",
  };

  function shouldSwap() {
    const d = document.documentElement;
    return d && d.dataset.pdSwap === "1";
  }
  function currentChallenge() {
    const d = document.documentElement;
    return (d && d.dataset.pdChallenge) || window.__SWAP_CHALLENGE_B64 || MY_CHALLENGE_B64;
  }
  function pickHeader(h, name) {
    if (!h) return "";
    const want = name.toLowerCase();
    for (const k in h) if (k.toLowerCase() === want && h[k] != null) return String(h[k]);
    return "";
  }
  let _cache = { b64: null, bytes: null };
  function myBody() {
    const b64 = currentChallenge();
    if (!b64) return null;
    if (_cache.b64 !== b64) _cache = { b64, bytes: Uint8Array.from(atob(b64), c => c.charCodeAt(0)) };
    return _cache.bytes;
  }

  // ---- byte helpers ----
  function toB64(buf) {
    let bytes;
    if (buf instanceof ArrayBuffer) bytes = new Uint8Array(buf);
    else if (buf instanceof Uint8Array) bytes = buf;
    else bytes = new TextEncoder().encode(String(buf));
    let out = "";
    for (let i = 0; i < bytes.length; i += 0x8000) out += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(out);
  }
  function normHeaders(h) {
    const out = {};
    if (!h) return out;
    if (h instanceof Headers) h.forEach((v, k) => (out[k] = v));
    else if (Array.isArray(h)) h.forEach(([k, v]) => (out[k] = v));
    else Object.assign(out, h);
    return out;
  }
  function bodyToBytes(b) {
    if (b == null) return null;
    if (b instanceof ArrayBuffer) return new Uint8Array(b);
    if (b instanceof Uint8Array) return b;
    if (b instanceof Blob) return null;
    if (typeof b === "string") return new TextEncoder().encode(b);
    if (b instanceof URLSearchParams) return new TextEncoder().encode(b.toString());
    return null;
  }

  // ---- live signing config (rotates ~hourly). The main-world fetch to the rules repo may be
  // CORS-blocked, so the reliable source is the attribute content.js published via the DOM. ----
  const APP_TOKEN_DEFAULT = "33d57ade8c02dbc5a333db99ff9ae26a";
  function finishCfg(cfg) {
    if (cfg.format) {
      // format already carries the prefix (e.g. 69750:{}:{:x}:6b22cb2d)
    } else if (cfg.prefix != null && cfg.suffix != null) {
      cfg.format = cfg.prefix + ":{}:{:x}:" + cfg.suffix;
    }
    if (!cfg.static_param || !cfg.format) return null;
    cfg.app_token = cfg.app_token || cfg["app-token"] || APP_TOKEN_DEFAULT;
    return cfg;
  }
  let _cfg = null, _cfgTs = 0;
  async function getConfig(force) {
    if (_cfg && !force && Date.now() - _cfgTs < 30000) return _cfg;
    // 1) live config published by content.js (isolated world, has host permission)
    const dom = document.documentElement;
    if (dom && dom.dataset.pdConfig) {
      try {
        const cfg = finishCfg(JSON.parse(dom.dataset.pdConfig));
        console.log("%c[swap-drm] DOM config ->", "color:#0ff", dom.dataset.pdConfig.slice(0, 200));
        if (cfg) { _cfg = cfg; _cfgTs = Date.now(); return cfg; }
      } catch (e) { console.warn("[swap-drm] DOM config parse failed:", e.message); }
    }
    // 2) best-effort direct fetch (works only if CORS allows), else fallback
    let cfg = null;
    try {
      const r = await ofFetch(CFG_URL + (CFG_URL.includes("?") ? "&" : "?") + "ts=" + Date.now(), { headers: { accept: "application/json" }, cache: "no-store" });
      if (r.ok) cfg = finishCfg(await r.json());
    } catch (e) { console.warn("[swap-drm] direct config fetch failed:", e.message); }
    if (!cfg) cfg = finishCfg(Object.assign({}, CFG_FALLBACK));
    console.log("%c[swap-drm] config ->", "color:#0ff", JSON.stringify(cfg).slice(0, 200));
    _cfg = cfg; _cfgTs = Date.now();
    return cfg;
  }

  // sign = format.replace("{}", SHA1_hex).replace("{:x}", hex(abs(checksum)))
  // SHA1 is over  static_param \n time \n path \n user-id   (NOT the body)
  async function reSign(path, userId, forceCfg) {
    const cfg = await getConfig(forceCfg);
    const time = Math.round(Date.now());
    const a = [cfg.static_param, String(time), path, String(userId || "")].join("\n");
    const s = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(a));
    const c = Array.from(new Uint8Array(s)).map(b => b.toString(16).padStart(2, "0")).join("");
    const l = c.split("").map(ch => ch.charCodeAt(0));
    const f = (cfg.checksum_indexes || []).reduce((acc, i) => acc + (l[i] || 0), 0) + (cfg.checksum_constant || 0);
    const sign = cfg.format.replace("{}", c).replace("{:x}", Math.abs(f).toString(16));
    return { time: String(time), sign, cfg };
  }

  // generic signed-path helper (GET endpoints): same algorithm, no body involved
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

  // Resolve a clicked post -> DRM info (mediaId + signed DASH URL + license path) or plain video URL.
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
    const userId = localStorage.getItem("userId") || localStorage.getItem("user_id") || "50226504";
    const xbc = localStorage.getItem("bcTokenSha") || "";
    const cfg = (await getConfig()) || CFG_FALLBACK;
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
      console.log("%c[swap-drm] post " + postId + " -> DRM media " + res.mediaId + " policyShort=" + res.policyShort + " [" + logs.join(" | ") + "]", "color:#0ff");
      return res;
    }
    // no DRM anywhere: plain video URL fallback (uses info from the first successful single-post fetch)
    const j = await getJson("/api2/v2/posts/" + postId);
    const list = j.media || (j.data && j.data.media) || [];
    const urls = [];
    const collect = (o, d) => {
      if (d > 6 || o == null) return;
      if (typeof o === "string") { if (/^https?:\/\//.test(o)) urls.push(o); return; }
      if (Array.isArray(o)) { o.forEach(x => collect(x, d + 1)); return; }
      if (typeof o === "object") { Object.keys(o).forEach(k => collect(o[k], d + 1)); }
    };
    const videos = list.filter(m => m.type === "video");
    for (const m of videos) {
      // Prefer the highest-quality source: videoSources is a map {"240":url,"720":url,...}.
      const scored = [];
      const add = (u, score) => { if (typeof u === "string" && /^https?:\/\//.test(u)) scored.push({ u, score }); };
      if (m.videoSources && typeof m.videoSources === "object") {
        for (const k of Object.keys(m.videoSources)) {
          const n = parseInt(k, 10);
          add(m.videoSources[k], Number.isFinite(n) ? n : 0);
        }
      }
      if (m.files) {
        for (const k of ["full", "source", "720", "720p", "1080", "1080p"]) {
          const f = m.files[k];
          if (typeof f === "string") add(f, { full: 10000, source: 12000, "720": 720, "720p": 720, "1080": 1080, "1080p": 1080 }[k]);
          else if (f && typeof f === "object") add(f.url, { full: 10000, source: 12000, "720": 720, "720p": 720, "1080": 1080, "1080p": 1080 }[k]);
        }
      }
      // resolve redirect endpoints are /...?...; keep mp4/m3u8 only, drop thumbnails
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

  function forward(kind, rec) {
    const payload = {
      ts: Date.now(), kind, mode: shouldSwap() ? "resign" : "capture",
      url: rec.url, method: rec.method,
      reqHeaders: rec.reqHeaders || {},
      reqBodyB64: rec.reqBodyB64 || null,
      myBodyB64: rec.myBodyB64 || null,
      reSign: rec.reSign || null,
      status: rec.status, ct: rec.ct,
      swapped: window.__swapped,
      responseBase64: rec.responseBase64 || null,
      len: (rec.responseBase64 || "").length,
    };
    const tag = kind + (rec.status !== undefined ? "_" + rec.status : "");
    console.log("%c[swap-drm] " + kind + " status=" + rec.status + " mode=" + payload.mode + " b64len=" + payload.len,
      "color:#0f0;font-weight:bold");
    window.__drmResp = payload;
    // Page-origin fetch to 127.0.0.1 is now blocked by Chrome's Local Network Access;
    // relay through content script -> background service worker (has 127.0.0.1 host permission).
    try { window.postMessage({ __pdRelay: "drm_" + tag, payload: payload }, "*"); } catch (e) {}
    fetch(RECV + "drm_" + tag, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
    }).catch(e => console.warn("[swap-drm] receiver post failed (relay used instead):", e.message));
  }

  // ---- build the full signed license request with OUR challenge as the body ----
  async function buildSigned(url, origHeaders, origBodyBytes, challengeOverride) {
    const cfg = await getConfig(true);
    const path = url.replace(/^https?:\/\/[^/]+/, "");
    const userId = pickHeader(origHeaders, "user-id") || pickHeader(origHeaders, "user_id") || localStorage.getItem("userId") || localStorage.getItem("user_id") || "";
    const time = Math.round(Date.now());
    const a = [cfg.static_param, String(time), path, String(userId)].join("\n");
    const s = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(a));
    const c = Array.from(new Uint8Array(s)).map(b => b.toString(16).padStart(2, "0")).join("");
    const l = c.split("").map(ch => ch.charCodeAt(0));
    const f = (cfg.checksum_indexes || []).reduce((acc, i) => acc + (l[i] || 0), 0) + (cfg.checksum_constant || 0);
    const sign = cfg.format.replace("{}", c).replace("{:x}", Math.abs(f).toString(16));
    const mb = challengeOverride ? Uint8Array.from(atob(challengeOverride), ch => ch.charCodeAt(0)) : myBody();
    const headers = {
      Accept: "application/json, text/plain, */*",
      "Content-Type": "application/octet-stream",
      "x-bc": pickHeader(origHeaders, "x-bc") || localStorage.getItem("bcTokenSha") || "",
      "app-token": cfg.app_token,
      "user-id": userId,
      time: String(time),
      sign: sign,
    };
    const xofrev = pickHeader(origHeaders, "x-of-rev"); if (xofrev) headers["x-of-rev"] = xofrev;
    const xhash = pickHeader(origHeaders, "x-hash"); if (xhash) headers["x-hash"] = xhash;
    return { headers, bodyBytes: mb, time, sign, path, userId, prefix: cfg.start || cfg.prefix, suffix: cfg.end || cfg.suffix };
  }

  // ---- fetch (RE-SIGN + body swap) ----
  const RE = /\/drm\/widevine|\/drm\/post/i;
  const ofFetch = window.fetch;
  window.fetch = function (input, init) {
    const url = typeof input === "string" ? input : (input && input.url) || "";
    if (!RE.test(url)) return ofFetch.apply(this, arguments);
    console.log("%c[swap-drm] intercept /drm -> " + url, "color:#f0a;font-weight:bold");
    const origHeaders = normHeaders(init && init.headers);
    const origBytes = init && init.body ? bodyToBytes(init.body) : null;
    const rec = { url, method: (init && init.method) || "POST", reqHeaders: origHeaders };
    const self = this;
    if (shouldSwap()) {
      if (!myBody()) { console.warn("[swap-drm] no challenge — passing through"); return ofFetch.apply(this, arguments); }
      // Re-sign fresh over [static_param, time, path, user-id]; swap body to OUR challenge.
      return buildSigned(url, origHeaders, origBytes).then(({ headers, bodyBytes, time, sign, path, userId, prefix, suffix }) => {
        window.__swapped++;
        rec.reqBodyB64 = origBytes ? toB64(origBytes) : null;
        rec.myBodyB64 = toB64(bodyBytes);
        rec.reSign = { time, sign, path, userId, prefix, suffix, sha1In: path };
        const ini = { method: "POST", headers, body: bodyBytes.buffer, signal: (init && init.signal) || undefined };
        console.log("%c[swap-drm] RE-SIGNED -> prefix=" + prefix + " sign=" + sign + " body=" + bodyBytes.length + "b", "color:#0f0;font-weight:bold");
        return ofFetch.call(self, url, ini);
      }).then(async (resp) => {
        const ct = resp.headers.get("content-type") || "";
        rec.status = resp.status; rec.ct = ct;
        try { rec.responseBase64 = toB64(await resp.clone().arrayBuffer()); }
        catch (e) { rec.responseBase64 = "ERR:" + e.message; }
        forward("fetch", rec);
        return resp;
      }).catch(e => { rec.status = "ERR"; rec.responseBase64 = "ERR:" + e.message; forward("fetch", rec); throw e; });
    }
    // capture mode
    rec.reqBodyB64 = origBytes ? toB64(origBytes) : null;
    const respP = ofFetch.apply(this, arguments);
    respP.then(async (resp) => {
      const ct = resp.headers.get("content-type") || "";
      rec.status = resp.status; rec.ct = ct;
      try { rec.responseBase64 = toB64(await resp.clone().arrayBuffer()); }
      catch (e) { rec.responseBase64 = "ERR:" + e.message; }
      forward("fetch", rec);
    }).catch(e => { rec.status = "ERR"; rec.responseBase64 = "ERR:" + e.message; forward("fetch", rec); });
    return respP;
  };

  // ---- XHR fallback (re-sign + swap) ----
  const OFSend = XMLHttpRequest.prototype.send;
  const OFOpen = XMLHttpRequest.prototype.open;
  const OFSetH = XMLHttpRequest.prototype.setRequestHeader;
  XMLHttpRequest.prototype.open = function (m, u) { this.__url = u; this.__method = m; this.__hdrs = {}; return OFOpen.apply(this, arguments); };
  XMLHttpRequest.prototype.setRequestHeader = function (k, v) { if (this.__hdrs) this.__hdrs[k] = v; return OFSetH.apply(this, arguments); };
  XMLHttpRequest.prototype.send = function (body) {
    if (!RE.test(this.__url || "")) return OFSend.apply(this, arguments);
    const xhr = this;
    const rec = { url: this.__url, method: this.__method || "POST", reqHeaders: this.__hdrs || {} };
    const origBytes = bodyToBytes(body);
    if (shouldSwap()) {
      if (!myBody()) { console.warn("[swap-drm] no challenge — passing through"); return OFSend.apply(this, arguments); }
      buildSigned(this.__url, this.__hdrs, origBytes).then(({ headers, bodyBytes, time, sign, path, userId, prefix }) => {
        window.__swapped++;
        rec.reqBodyB64 = origBytes ? toB64(origBytes) : null;
        rec.myBodyB64 = toB64(bodyBytes);
        rec.reSign = { time, sign, path, userId, prefix };
        // Record what we ACTUALLY send (not the app's stale headers) so a 400 is unambiguous.
        rec.sentHeaders = headers;
        rec.sentSign = sign;
        rec.sentTime = String(time);
        rec.sentBodyLen = bodyBytes ? bodyBytes.length : 0;
        console.log("%c[swap-drm] XHR RE-SIGNED -> sign=" + sign + " time=" + time + " user-id=" + userId + " body=" + (bodyBytes?bodyBytes.length:0) + "b", "color:#0f0;font-weight:bold");
        // Re-opening/re-sending the app's own XHR leaves its `load` event unreliable, so make an
        // independent same-origin fetch (cookies attach; response fully under our control).
        ofFetch(this.__url, { method: this.__method || "POST", headers, body: bodyBytes })
          .then(async (resp) => {
            rec.status = resp.status; rec.ct = resp.headers.get("content-type") || "";
            try { rec.responseBase64 = toB64(await resp.clone().arrayBuffer()); }
            catch (e) { rec.responseBase64 = "ERR:" + e.message; }
            console.log("%c[swap-drm] XHR RESPONSE status=" + resp.status + " (" + (rec.responseBase64 ? Math.floor(rec.responseBase64.length*3/4) : 0) + "b)", "color:" + (resp.status===200?"#0f0":"#f00") + ";font-weight:bold");
            forward("xhr", rec);
          })
          .catch(e => { rec.status = "ERR"; rec.responseBase64 = "ERR:" + e.message; console.warn("[swap-drm] XHR fetch threw:", e.message); forward("xhr", rec); });
      });
      return; // don't send the app's XHR — we captured via our own fetch
    }
    rec.reqBodyB64 = origBytes ? toB64(origBytes) : null;
    xhr.addEventListener("load", () => {
      rec.status = xhr.status; rec.ct = xhr.getResponseHeader("content-type") || "";
      try { const r = xhr.response; rec.responseBase64 = (r instanceof ArrayBuffer || r instanceof Uint8Array) ? toB64(r) : toB64(xhr.responseText || ""); }
      catch (e) { rec.responseBase64 = "ERR:" + e.message; }
      forward("xhr", rec);
    });
    xhr.addEventListener("error", () => { rec.status = "ERR"; forward("xhr", rec); });
    return OFSend.call(xhr, body);
  };

  const body0 = myBody();
  window.__swapped = 0;
  if (!document.documentElement.dataset.pdSwap) document.documentElement.dataset.pdSwap = "1";
  console.log("%c[swap-drm] " + (body0 ? "ARMED with a " + body0.length + "-byte challenge. mode=" + (shouldSwap() ? "RE-SIGN + SWAP" : "CAPTURE") + "." : "no challenge available."),
    "color:#ff0;font-weight:bold");
  console.log("[swap-drm] RE-SIGN mode: fetches live config, signs [static,time,path,user-id], swaps body to OUR challenge. Re-play the video and tell the agent 'done'.");

  // ---- MANUAL TRIGGER: force a license request even if the app cached it ----
  // In the console, after the video has started, run:   window.pdGetLicense()
  // It re-signs fresh, uses OUR challenge as the body, POSTs to onlyfans.com (same-origin,
  // cookies attach), prints the FULL response base64 to the console, and forwards to the receiver.
  window.__lastDrmPath = window.__lastDrmPath || "/api2/v2/users/media/4788256878/drm/post/2868533319?type=widevine";
  window.pdGetLicense = async function (pathArg, challengeArg) {
    const path = pathArg || window.__lastDrmPath;
    const userId = localStorage.getItem("userId") || localStorage.getItem("user_id") || "50226504";
    const xbc = localStorage.getItem("bcTokenSha") || "";
    const chB64 = challengeArg === "app" ? APP_CHALLENGE_B64
      : (typeof challengeArg === "string" && challengeArg.length > 100 ? challengeArg : null);
    const chLabel = challengeArg === "app" ? "app-3932" : (chB64 ? "custom" : "ours");
    let out;
    try {
      const built = await buildSigned("https://onlyfans.com" + path, { "user-id": userId, "x-bc": xbc }, null, chB64 || undefined);
      out = built;
      console.log("%c[swap-drm] pdGetLicense -> " + path + "\n  sign=" + built.sign + "\n  user-id=" + userId + " x-bc=" + (xbc ? xbc.slice(0, 12) + "…" : "(EMPTY)") + " challenge=" + chLabel + " body=" + built.bodyBytes.length + "b" + " headers=" + Object.keys(built.headers).join(","), "color:#ff0;font-weight:bold");
    } catch (e) {
      console.error("%c[swap-drm] pdGetLicense build FAILED:", "color:#f00;font-weight:bold", e.message);
      forward("manual", { url: "https://onlyfans.com" + path, status: "BUILD_ERR", responseBase64: "ERR:" + e.message, reSign: { userId, xbc, challenge: chLabel } });
      return null;
    }
    try {
      const resp = await ofFetch("https://onlyfans.com" + path, { method: "POST", headers: out.headers, body: out.bodyBytes });
      const ab = await resp.arrayBuffer();
      const b64 = toB64(ab);
      console.log("%c[swap-drm] === RESPONSE status=" + resp.status + " ct=" + (resp.headers.get("content-type") || "") + " b64len=" + b64.length + " ===", "color:#0f0;font-size:16px;font-weight:bold");
      console.log("%c[swap-drm] RESPONSE B64 (copy the next line):", "color:#0ff;font-weight:bold");
      console.log(b64);
      forward("manual_" + chLabel, { url: "https://onlyfans.com" + path, status: resp.status, ct: resp.headers.get("content-type") || "", responseBase64: b64, reSign: { sign: out.sign, userId, xbc, challenge: chLabel }, sentHeaders: out.headers, sentBodyLen: out.bodyBytes.length });
      return b64;
    } catch (e) {
      console.error("%c[swap-drm] pdGetLicense FETCH FAILED:", "color:#f00;font-weight:bold", e.message);
      forward("manual_" + chLabel, { url: "https://onlyfans.com" + path, status: "FETCH_ERR", responseBase64: "ERR:" + e.message, reSign: { sign: out.sign, userId, xbc, challenge: chLabel } });
      return null;
    }
  };
  console.log("%c[swap-drm] ready. If no capture lands, run  window.pdGetLicense()  in the console after the video plays.", "color:#0ff");

  // ---- bridge for the content-script download button ----
  // content.js posts {pdCmd:"license"}; we run pdGetLicense() (our device) and answer
  // with the response b64 + the challenge b64 actually used, so the local helper can
  // unwrap the content key.
  window.addEventListener("message", (ev) => {
    if (ev.source !== window || !ev.data || ev.data.pdCmd !== "license") return;
    (async () => {
      const postId = ev.data.postId || null;
      // phase 2: content script fetched a per-media challenge from the local helper; sign + POST license
      if (ev.data.challengeB64 && ev.data.path) {
        let b64 = null;
        try { b64 = await window.pdGetLicense(ev.data.path, ev.data.challengeB64); }
        catch (e) { console.error("[swap-drm] pdGetLicense failed", e.message); }
        window.postMessage({ pdCmdResult: "license", b64: b64, challengeB64: ev.data.challengeB64, dashUrl: ev.data.dashUrl || null, plainUrl: null, mediaId: ev.data.mediaId || null, postId: postId, path: ev.data.path, resolveErr: b64 ? null : "license POST failed" }, "*");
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
      window.postMessage({ pdCmdResult: "resolved", plainUrl: plainUrl, mediaJson: mediaJson, dashUrl: dashUrl, mediaId: mediaId, postId: postId, path: path, resolveErr: resolveErr }, "*");
    })();
  });

  // ---- TEST HOOK: return the computed sign + its exact inputs, so it can be checked
  // against an independent reference implementation of the same algorithm. ----
  window.pdSign = async function (pathArg, userIdArg) {
    const userId = userIdArg || localStorage.getItem("userId") || localStorage.getItem("user_id") || "";
    const path = pathArg || window.__lastDrmPath || "/api2/v2/users/media/4788256878/drm/post/2868533319?type=widevine";
    const built = await buildSigned("https://onlyfans.com" + path, { "user-id": userId, "x-bc": "" }, null);
    return { sign: built.sign, time: built.time, path: built.path, userId: built.userId,
             static_param: (await getConfig(true)).static_param, format: (await getConfig(true)).format,
             checksum_constant: (await getConfig(true)).checksum_constant,
             checksum_indexes: (await getConfig(true)).checksum_indexes };
  };
})();
