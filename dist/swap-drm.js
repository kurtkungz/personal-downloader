(function() {
  if (window.__swapDrmArmed) return;
  window.__swapDrmArmed = !0;
  const F = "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Z2VfY2VydGlmaWNhdGVfaGFzaF9ieXRlcxIsOFAxc1cwRVBKY3NsdzdVelJzaVhMNjR3K081MEVkK1JCSUN0YXkxZzI0TT0aFgoMY29tcGFueV9uYW1lEgZHb29nbGUaIAoKbW9kZWxfbmFtZRISc2RrX2dwaG9uZTY0X2FybTY0Gh4KEWFyY2hpdGVjdHVyZV9uYW1lEglhcm02NC12OGEaFQoLZGV2aWNlX25hbWUSBmVtdTY0YRoiCgxwcm9kdWN0X25hbWUSEnNka19ncGhvbmU2NF9hcm02NBpdCgpidWlsZF9pbmZvEk9nb29nbGUvc2RrX2dwaG9uZTY0X2FybTY0L2VtdTY0YToxNC9VRTFBLjIzMDgyOS4wNTAvMTIwNzc0NDM6dXNlcmRlYnVnL2Rldi1rZXlzGigKFHdpZGV2aW5lX2NkbV92ZXJzaW9uEhAxOC4wLjBAMzQwNzIwMDAwGiQKH29lbV9jcnlwdG9fc2VjdXJpdHlfcGF0Y2hfbGV2ZWwSATAa6wEKHG9lbV9jcnlwdG9fYnVpbGRfaW5mb3JtYXRpb24SygF7InNvY192ZW5kb3IiOiJMM18yODYxMyIsInNvY19tb2RlbCI6IkFSTSA2NCBiaXQiLCJ0YV92ZXIiOiIxOC4xLjArTWF5ICAxIDIwMjNfMDY6MzI6NThfIiwidXNlc19vcGsiOmZhbHNlLCJ0ZWVfb3MiOiJub25lIiwidGVlX29zX3ZlciI6IjAuMC4wIiwiZm9ybV9mYWN0b3IiOiJMMyIsImltcGxlbWVudGVyIjoiV2lkZXZpbmUiLCJmdXNlZCI6ZmFsc2V9MhgIARABIAAoEjAAQABIAFABWABgAWgBcAESWApWCjAIARIQOWu4+5IT3EG0X9Kze8neoxoKZG92ZXJ1bm5lciIKNDc4ODI1Njg3OCoCSEQQARogMUJBQTdFQUYwMDAwMDAwMDAxMDAwMDAwMDAwMDAwMDAYASCQzo3ZBjAVOMj8l+wGGoACc+702lew4fw6kS89uuABxcDT+uoyEgvv3rtF6P68mjeRP7m5Vt9wavU7w1m9pK8vlrxAGzjgSHHuwxr9Be4ChZYwVT7Dfo+GU59rOm8BFA5W2/vSd2YJXyF1Eef5oDhtHOHScBihnDkANSrqEuWO9JV0nIDDSA9226+P13ZyR7wNriMJU59zgtb+OQeSJNk3YGM1PJTJHGcPPN0vApuO/E1hsO1+ryo8YmX3E0srbwdnbbXRqQqQGQazdclciOcYxpo+z/mIHlqBzSQz2JPrkEN9m7CYTXWTH9b1P8e9Y7XJx8s6Aq1Je1x+Xjg7wQ4VfTtR87mgWbo4rNSl7lxzIA==", Q = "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", Y = "http://127.0.0.1:8799/", D = "https://raw.githubusercontent.com/Fanclan/OnlyFans-Dynamic-Rules/main/rules.json", O = {
    static_param: "oSIxoXh1GzAwcIghMnXUtvhOGUf30Qse",
    app_token: "33d57ade8c02dbc5a333db99ff9ae26a",
    checksum_constant: -556,
    checksum_indexes: [0, 2, 3, 4, 5, 5, 6, 7, 8, 9, 9, 10, 11, 13, 15, 17, 18, 21, 21, 21, 24, 24, 25, 26, 26, 26, 26, 27, 28, 34, 36, 39],
    format: "69750:{}:{:x}:6b22cb2d"
  };
  function C() {
    const e = document.documentElement;
    return e && e.dataset.pdSwap === "1";
  }
  function G() {
    const e = document.documentElement;
    return e && e.dataset.pdChallenge || window.__SWAP_CHALLENGE_B64 || F;
  }
  function x(e, t) {
    if (!e) return "";
    const s = t.toLowerCase();
    for (const n in e) if (n.toLowerCase() === s && e[n] != null) return String(e[n]);
    return "";
  }
  let j = { b64: null, bytes: null };
  function R() {
    const e = G();
    return j.b64 !== e && (j = { b64: e, bytes: Uint8Array.from(atob(e), (t) => t.charCodeAt(0)) }), j.bytes;
  }
  function b(e) {
    let t;
    e instanceof ArrayBuffer ? t = new Uint8Array(e) : e instanceof Uint8Array ? t = e : t = new TextEncoder().encode(String(e));
    let s = "";
    for (let n = 0; n < t.length; n += 32768) s += String.fromCharCode.apply(null, t.subarray(n, n + 32768));
    return btoa(s);
  }
  function Z(e) {
    const t = {};
    return e && (e instanceof Headers ? e.forEach((s, n) => t[n] = s) : Array.isArray(e) ? e.forEach(([s, n]) => t[s] = n) : Object.assign(t, e)), t;
  }
  function q(e) {
    return e == null ? null : e instanceof ArrayBuffer ? new Uint8Array(e) : e instanceof Uint8Array ? e : e instanceof Blob ? null : typeof e == "string" ? new TextEncoder().encode(e) : e instanceof URLSearchParams ? new TextEncoder().encode(e.toString()) : null;
  }
  const P = "33d57ade8c02dbc5a333db99ff9ae26a";
  function U(e) {
    return e.format || e.prefix != null && e.suffix != null && (e.format = e.prefix + ":{}:{:x}:" + e.suffix), !e.static_param || !e.format ? null : (e.app_token = e.app_token || e["app-token"] || P, e);
  }
  let N = null, v = 0;
  async function I(e) {
    if (N && !e && Date.now() - v < 3e4) return N;
    const t = document.documentElement;
    if (t && t.dataset.pdConfig)
      try {
        const n = U(JSON.parse(t.dataset.pdConfig));
        if (console.log("%c[swap-drm] DOM config ->", "color:#0ff", t.dataset.pdConfig.slice(0, 200)), n)
          return N = n, v = Date.now(), n;
      } catch (n) {
        console.warn("[swap-drm] DOM config parse failed:", n.message);
      }
    let s = null;
    try {
      const n = await E(D + (D.includes("?") ? "&" : "?") + "ts=" + Date.now(), { headers: { accept: "application/json" }, cache: "no-store" });
      n.ok && (s = U(await n.json()));
    } catch (n) {
      console.warn("[swap-drm] direct config fetch failed:", n.message);
    }
    return s || (s = U(Object.assign({}, O))), console.log("%c[swap-drm] config ->", "color:#0ff", JSON.stringify(s).slice(0, 200)), N = s, v = Date.now(), s;
  }
  async function V(e, t) {
    const s = await I(), n = Math.round(Date.now()), a = [s.static_param, String(n), e, String(t)].join(`
`), r = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(a)), i = Array.from(new Uint8Array(r)).map((u) => u.toString(16).padStart(2, "0")).join(""), l = i.split("").map((u) => u.charCodeAt(0)), o = (s.checksum_indexes || []).reduce((u, g) => u + (l[g] || 0), 0) + (s.checksum_constant || 0), d = s.format.replace("{}", i).replace("{:x}", Math.abs(o).toString(16));
    return { time: String(n), sign: d, cfg: s };
  }
  function H(e) {
    return e ? e.drm && e.drm.manifest ? e.drm : e.files && e.files.drm && e.files.drm.manifest ? e.files.drm : null : null;
  }
  function K(e, t, s) {
    const n = t.signature && t.signature.dash || {}, a = t.manifest.dash, r = a.indexOf("?") >= 0 ? "&" : "?", i = a + r + "Policy=" + encodeURIComponent(n["CloudFront-Policy"] || "") + "&Signature=" + encodeURIComponent(n["CloudFront-Signature"] || "") + "&Key-Pair-Id=" + encodeURIComponent(n["CloudFront-Key-Pair-Id"] || "");
    return {
      mediaId: e.id,
      dashUrl: i,
      plainUrl: null,
      mediaJson: JSON.stringify(e).slice(0, 8e3),
      licensePath: "/api2/v2/users/media/" + e.id + "/drm/post/" + s + "?type=widevine",
      policyShort: /\.\.\./.test(n["CloudFront-Policy"] || "")
    };
  }
  async function z(e) {
    const t = localStorage.getItem("userId") || localStorage.getItem("user_id") || "50226504", s = localStorage.getItem("bcTokenSha") || "", n = await I() || O, a = async (c) => {
      const { time: p, sign: f } = await V(c, t), h = { accept: "application/json, text/plain, */*", "app-token": n.app_token, "user-id": t, time: p, sign: f };
      s && (h["x-bc"] = s);
      const w = await E("https://onlyfans.com" + c, { headers: h }), y = await w.text();
      if (!w.ok) throw new Error("GET " + c + " -> " + w.status + " " + y.slice(0, 120).replace(/\s+/g, " "));
      return JSON.parse(y);
    }, r = (c, p) => {
      const f = c.media || c.data && c.data.media || [];
      for (const h of f) {
        const w = H(h);
        if (w && w.manifest) return { m: h, d: w };
      }
      if (c.posts && p) {
        const h = c.posts.find((w) => String(w.id) === String(p));
        if (h) for (const w of h.media || []) {
          const y = H(w);
          if (y && y.manifest) return { m: w, d: y };
        }
      }
      return null;
    };
    let i = null, l = null, o = null, d = [];
    for (const c of ["/api2/v2/posts/" + e, "/api2/v2/posts/" + e + "?skip_users=all"])
      try {
        const p = await a(c);
        p.author && p.author.id && (l = p.author.id);
        const f = r(p, e);
        if (d.push(c + " media=" + (p.media || []).length + " drm=" + !!f), f && (i = f, !/\.\.\./.test(((f.d.signature || {}).dash || {})["CloudFront-Policy"] || "")))
          break;
      } catch (p) {
        o = p.message, d.push(c + " ERR " + p.message);
      }
    if ((!i || /\.\.\./.test(((i.d.signature || {}).dash || {})["CloudFront-Policy"] || "")) && l)
      for (const c of [0, 10, 20]) {
        const p = "/api2/v2/users/" + l + "/posts?limit=10&offset=" + c + "&order=publish_date_desc&skip_users=all";
        try {
          const f = await a(p), h = r(f, e);
          if (d.push("feed@" + c + " posts=" + (f.posts || []).length + " drm=" + !!h), h && (i = h, !/\.\.\./.test(((h.d.signature || {}).dash || {})["CloudFront-Policy"] || "")))
            break;
        } catch (f) {
          d.push("feed@" + c + " ERR " + f.message);
        }
      }
    if (i) {
      const c = K(i.m, i.d, e);
      return console.log("%c[swap-drm] post " + e + " -> DRM media " + c.mediaId + " policyShort=" + c.policyShort + " [" + d.join(" | ") + "]", "color:#0ff"), c;
    }
    const u = await a("/api2/v2/posts/" + e), g = u.media || u.data && u.data.media || [], B = g.filter((c) => c.type === "video");
    for (const c of B) {
      const p = [], f = (m, A) => {
        typeof m == "string" && /^https?:\/\//.test(m) && p.push({ u: m, score: A });
      };
      if (c.videoSources && typeof c.videoSources == "object")
        for (const m of Object.keys(c.videoSources)) {
          const A = parseInt(m, 10);
          f(c.videoSources[m], Number.isFinite(A) ? A : 0);
        }
      if (c.files)
        for (const m of ["full", "source", "720", "720p", "1080", "1080p"]) {
          const A = c.files[m];
          typeof A == "string" ? f(A, { full: 1e4, source: 12e3, 720: 720, "720p": 720, 1080: 1080, "1080p": 1080 }[m]) : A && typeof A == "object" && f(A.url, { full: 1e4, source: 12e3, 720: 720, "720p": 720, 1080: 1080, "1080p": 1080 }[m]);
        }
      const h = [], w = /* @__PURE__ */ new Set();
      for (const m of p.sort((A, _) => _.score - A.score))
        w.has(m.u) || /_frame_0|150x150|760x428|960x960/.test(m.u) || /\.(jpe?g|png|webp)(\?|$)/i.test(m.u) || (w.add(m.u), h.push(m.u));
      const X = h.filter((m) => /\.mp4(\?|$)|\/mp4\//i.test(m))[0] || h.find((m) => /\.m3u8/i.test(m)) || h[0] || null;
      if (X) return { mediaId: c.id, dashUrl: null, plainUrl: X, mediaJson: JSON.stringify(c).slice(0, 8e3), licensePath: null };
    }
    throw new Error("no drm + no video url in post " + e + " (media=" + g.length + "; " + d.join(" | ") + ")" + (o ? " lastErr=" + o : ""));
  }
  function S(e, t) {
    const s = {
      ts: Date.now(),
      kind: e,
      mode: C() ? "resign" : "capture",
      url: t.url,
      method: t.method,
      reqHeaders: t.reqHeaders || {},
      reqBodyB64: t.reqBodyB64 || null,
      myBodyB64: t.myBodyB64 || null,
      reSign: t.reSign || null,
      status: t.status,
      ct: t.ct,
      swapped: window.__swapped,
      responseBase64: t.responseBase64 || null,
      len: (t.responseBase64 || "").length
    }, n = e + (t.status !== void 0 ? "_" + t.status : "");
    console.log(
      "%c[swap-drm] " + e + " status=" + t.status + " mode=" + s.mode + " b64len=" + s.len,
      "color:#0f0;font-weight:bold"
    ), window.__drmResp = s;
    try {
      window.postMessage({ __pdRelay: "drm_" + n, payload: s }, "*");
    } catch {
    }
    fetch(Y + "drm_" + n, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(s)
    }).catch((a) => console.warn("[swap-drm] receiver post failed (relay used instead):", a.message));
  }
  async function M(e, t, s, n) {
    const a = await I(!0), r = e.replace(/^https?:\/\/[^/]+/, ""), i = x(t, "user-id") || x(t, "user_id") || localStorage.getItem("userId") || localStorage.getItem("user_id") || "", l = Math.round(Date.now()), o = [a.static_param, String(l), r, String(i)].join(`
`), d = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(o)), u = Array.from(new Uint8Array(d)).map((y) => y.toString(16).padStart(2, "0")).join(""), g = u.split("").map((y) => y.charCodeAt(0)), B = (a.checksum_indexes || []).reduce((y, X) => y + (g[X] || 0), 0) + (a.checksum_constant || 0), c = a.format.replace("{}", u).replace("{:x}", Math.abs(B).toString(16)), p = n ? Uint8Array.from(atob(n), (y) => y.charCodeAt(0)) : R(), f = {
      Accept: "application/json, text/plain, */*",
      "Content-Type": "application/octet-stream",
      "x-bc": x(t, "x-bc") || localStorage.getItem("bcTokenSha") || "",
      "app-token": a.app_token,
      "user-id": i,
      time: String(l),
      sign: c
    }, h = x(t, "x-of-rev");
    h && (f["x-of-rev"] = h);
    const w = x(t, "x-hash");
    return w && (f["x-hash"] = w), { headers: f, bodyBytes: p, time: l, sign: c, path: r, userId: i, prefix: a.start || a.prefix, suffix: a.end || a.suffix };
  }
  const L = /\/drm\/widevine|\/drm\/post/i, E = window.fetch;
  window.fetch = function(e, t) {
    const s = typeof e == "string" ? e : e && e.url || "";
    if (!L.test(s)) return E.apply(this, arguments);
    console.log("%c[swap-drm] intercept /drm -> " + s, "color:#f0a;font-weight:bold");
    const n = Z(t && t.headers), a = t && t.body ? q(t.body) : null, r = { url: s, method: t && t.method || "POST", reqHeaders: n }, i = this;
    if (C())
      return R() ? M(s, n).then(({ headers: o, bodyBytes: d, time: u, sign: g, path: B, userId: c, prefix: p, suffix: f }) => {
        window.__swapped++, r.reqBodyB64 = a ? b(a) : null, r.myBodyB64 = b(d), r.reSign = { time: u, sign: g, path: B, userId: c, prefix: p, suffix: f, sha1In: B };
        const h = { method: "POST", headers: o, body: d.buffer, signal: t && t.signal || void 0 };
        return console.log("%c[swap-drm] RE-SIGNED -> prefix=" + p + " sign=" + g + " body=" + d.length + "b", "color:#0f0;font-weight:bold"), E.call(i, s, h);
      }).then(async (o) => {
        const d = o.headers.get("content-type") || "";
        r.status = o.status, r.ct = d;
        try {
          r.responseBase64 = b(await o.clone().arrayBuffer());
        } catch (u) {
          r.responseBase64 = "ERR:" + u.message;
        }
        return S("fetch", r), o;
      }).catch((o) => {
        throw r.status = "ERR", r.responseBase64 = "ERR:" + o.message, S("fetch", r), o;
      }) : (console.warn("[swap-drm] no challenge — passing through"), E.apply(this, arguments));
    r.reqBodyB64 = a ? b(a) : null;
    const l = E.apply(this, arguments);
    return l.then(async (o) => {
      const d = o.headers.get("content-type") || "";
      r.status = o.status, r.ct = d;
      try {
        r.responseBase64 = b(await o.clone().arrayBuffer());
      } catch (u) {
        r.responseBase64 = "ERR:" + u.message;
      }
      S("fetch", r);
    }).catch((o) => {
      r.status = "ERR", r.responseBase64 = "ERR:" + o.message, S("fetch", r);
    }), l;
  };
  const T = XMLHttpRequest.prototype.send, W = XMLHttpRequest.prototype.open, J = XMLHttpRequest.prototype.setRequestHeader;
  XMLHttpRequest.prototype.open = function(e, t) {
    return this.__url = t, this.__method = e, this.__hdrs = {}, W.apply(this, arguments);
  }, XMLHttpRequest.prototype.setRequestHeader = function(e, t) {
    return this.__hdrs && (this.__hdrs[e] = t), J.apply(this, arguments);
  }, XMLHttpRequest.prototype.send = function(e) {
    if (!L.test(this.__url || "")) return T.apply(this, arguments);
    const t = this, s = { url: this.__url, method: this.__method || "POST", reqHeaders: this.__hdrs || {} }, n = q(e);
    if (C()) {
      if (!R())
        return console.warn("[swap-drm] no challenge — passing through"), T.apply(this, arguments);
      M(this.__url, this.__hdrs).then(({ headers: a, bodyBytes: r, time: i, sign: l, path: o, userId: d, prefix: u }) => {
        window.__swapped++, s.reqBodyB64 = n ? b(n) : null, s.myBodyB64 = b(r), s.reSign = { time: i, sign: l, path: o, userId: d, prefix: u }, s.sentHeaders = a, s.sentSign = l, s.sentTime = String(i), s.sentBodyLen = r ? r.length : 0, console.log("%c[swap-drm] XHR RE-SIGNED -> sign=" + l + " time=" + i + " user-id=" + d + " body=" + (r ? r.length : 0) + "b", "color:#0f0;font-weight:bold"), E(this.__url, { method: this.__method || "POST", headers: a, body: r }).then(async (g) => {
          s.status = g.status, s.ct = g.headers.get("content-type") || "";
          try {
            s.responseBase64 = b(await g.clone().arrayBuffer());
          } catch (B) {
            s.responseBase64 = "ERR:" + B.message;
          }
          console.log("%c[swap-drm] XHR RESPONSE status=" + g.status + " (" + (s.responseBase64 ? Math.floor(s.responseBase64.length * 3 / 4) : 0) + "b)", "color:" + (g.status === 200 ? "#0f0" : "#f00") + ";font-weight:bold"), S("xhr", s);
        }).catch((g) => {
          s.status = "ERR", s.responseBase64 = "ERR:" + g.message, console.warn("[swap-drm] XHR fetch threw:", g.message), S("xhr", s);
        });
      });
      return;
    }
    return s.reqBodyB64 = n ? b(n) : null, t.addEventListener("load", () => {
      s.status = t.status, s.ct = t.getResponseHeader("content-type") || "";
      try {
        const a = t.response;
        s.responseBase64 = a instanceof ArrayBuffer || a instanceof Uint8Array ? b(a) : b(t.responseText || "");
      } catch (a) {
        s.responseBase64 = "ERR:" + a.message;
      }
      S("xhr", s);
    }), t.addEventListener("error", () => {
      s.status = "ERR", S("xhr", s);
    }), T.call(t, e);
  };
  const k = R();
  window.__swapped = 0, document.documentElement.dataset.pdSwap || (document.documentElement.dataset.pdSwap = "1"), console.log(
    "%c[swap-drm] " + (k ? "ARMED with a " + k.length + "-byte challenge. mode=" + (C() ? "RE-SIGN + SWAP" : "CAPTURE") + "." : "no challenge available."),
    "color:#ff0;font-weight:bold"
  ), console.log("[swap-drm] RE-SIGN mode: fetches live config, signs [static,time,path,user-id], swaps body to OUR challenge. Re-play the video and tell the agent 'done'."), window.__lastDrmPath = window.__lastDrmPath || "/api2/v2/users/media/4788256878/drm/post/2868533319?type=widevine", window.pdGetLicense = async function(e, t) {
    const s = e || window.__lastDrmPath, n = localStorage.getItem("userId") || localStorage.getItem("user_id") || "50226504", a = localStorage.getItem("bcTokenSha") || "", r = t === "app" ? Q : typeof t == "string" && t.length > 100 ? t : null, i = t === "app" ? "app-3932" : r ? "custom" : "ours";
    let l;
    try {
      const o = await M("https://onlyfans.com" + s, { "user-id": n, "x-bc": a }, null, r || void 0);
      l = o, console.log("%c[swap-drm] pdGetLicense -> " + s + `
  sign=` + o.sign + `
  user-id=` + n + " x-bc=" + (a ? a.slice(0, 12) + "…" : "(EMPTY)") + " challenge=" + i + " body=" + o.bodyBytes.length + "b headers=" + Object.keys(o.headers).join(","), "color:#ff0;font-weight:bold");
    } catch (o) {
      return console.error("%c[swap-drm] pdGetLicense build FAILED:", "color:#f00;font-weight:bold", o.message), S("manual", { url: "https://onlyfans.com" + s, status: "BUILD_ERR", responseBase64: "ERR:" + o.message, reSign: { userId: n, xbc: a, challenge: i } }), null;
    }
    try {
      const o = await E("https://onlyfans.com" + s, { method: "POST", headers: l.headers, body: l.bodyBytes }), d = await o.arrayBuffer(), u = b(d);
      return console.log("%c[swap-drm] === RESPONSE status=" + o.status + " ct=" + (o.headers.get("content-type") || "") + " b64len=" + u.length + " ===", "color:#0f0;font-size:16px;font-weight:bold"), console.log("%c[swap-drm] RESPONSE B64 (copy the next line):", "color:#0ff;font-weight:bold"), console.log(u), S("manual_" + i, { url: "https://onlyfans.com" + s, status: o.status, ct: o.headers.get("content-type") || "", responseBase64: u, reSign: { sign: l.sign, userId: n, xbc: a, challenge: i }, sentHeaders: l.headers, sentBodyLen: l.bodyBytes.length }), u;
    } catch (o) {
      return console.error("%c[swap-drm] pdGetLicense FETCH FAILED:", "color:#f00;font-weight:bold", o.message), S("manual_" + i, { url: "https://onlyfans.com" + s, status: "FETCH_ERR", responseBase64: "ERR:" + o.message, reSign: { sign: l.sign, userId: n, xbc: a, challenge: i } }), null;
    }
  }, console.log("%c[swap-drm] ready. If no capture lands, run  window.pdGetLicense()  in the console after the video plays.", "color:#0ff"), window.addEventListener("message", (e) => {
    e.source !== window || !e.data || e.data.pdCmd !== "license" || (async () => {
      const t = e.data.postId || null;
      if (e.data.challengeB64 && e.data.path) {
        let o = null;
        try {
          o = await window.pdGetLicense(e.data.path, e.data.challengeB64);
        } catch (d) {
          console.error("[swap-drm] pdGetLicense failed", d.message);
        }
        window.postMessage({ pdCmdResult: "license", b64: o, challengeB64: e.data.challengeB64, dashUrl: e.data.dashUrl || null, plainUrl: null, mediaId: e.data.mediaId || null, postId: t, path: e.data.path, resolveErr: o ? null : "license POST failed" }, "*");
        return;
      }
      let s = null, n = null, a = null, r = null, i = null, l = null;
      if (t)
        try {
          const o = await z(t);
          s = o.licensePath, n = o.dashUrl, a = o.mediaId, r = o.plainUrl, i = o.mediaJson;
        } catch (o) {
          l = o.message;
        }
      window.postMessage({ pdCmdResult: "resolved", plainUrl: r, mediaJson: i, dashUrl: n, mediaId: a, postId: t, path: s, resolveErr: l }, "*");
    })();
  }), window.pdSign = async function(e, t) {
    const s = t || localStorage.getItem("userId") || localStorage.getItem("user_id") || "", n = e || window.__lastDrmPath || "/api2/v2/users/media/4788256878/drm/post/2868533319?type=widevine", a = await M("https://onlyfans.com" + n, { "user-id": s, "x-bc": "" });
    return {
      sign: a.sign,
      time: a.time,
      path: a.path,
      userId: a.userId,
      static_param: (await I(!0)).static_param,
      format: (await I(!0)).format,
      checksum_constant: (await I(!0)).checksum_constant,
      checksum_indexes: (await I(!0)).checksum_indexes
    };
  };
})();
