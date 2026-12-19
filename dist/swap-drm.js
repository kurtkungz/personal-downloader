(function() {
  if (window.__swapDrmArmed) return;
  window.__swapDrmArmed = !0;
  const C = window.fetch, P = "https://raw.githubusercontent.com/Fanclan/OnlyFans-Dynamic-Rules/main/rules.json", F = {
    static_param: "oSIxoXh1GzAwcIghMnXUtvhOGUf30Qse",
    app_token: "33d57ade8c02dbc5a333db99ff9ae26a",
    checksum_constant: -556,
    checksum_indexes: [0, 2, 3, 4, 5, 5, 6, 7, 8, 9, 9, 10, 11, 13, 15, 17, 18, 21, 21, 21, 24, 24, 25, 26, 26, 26, 26, 27, 28, 34, 36, 39],
    format: "69750:{}:{:x}:6b22cb2d"
  }, O = "33d57ade8c02dbc5a333db99ff9ae26a";
  function I(t) {
    return !t.format && t.prefix != null && t.suffix != null && (t.format = t.prefix + ":{}:{:x}:" + t.suffix), !t.static_param || !t.format ? null : (t.app_token = t.app_token || t["app-token"] || O, t);
  }
  let x = null, U = 0;
  async function A(t) {
    if (x && !t && Date.now() - U < 3e4) return x;
    const s = document.documentElement;
    if (s && s.dataset.pdConfig)
      try {
        const e = I(JSON.parse(s.dataset.pdConfig));
        if (e)
          return x = e, U = Date.now(), e;
      } catch (e) {
        console.warn("[swap-drm] DOM config parse failed:", e.message);
      }
    let o = null;
    try {
      const e = await C(P + "?ts=" + Date.now(), { headers: { accept: "application/json" }, cache: "no-store" });
      e.ok && (o = I(await e.json()));
    } catch (e) {
      console.warn("[swap-drm] direct config fetch failed:", e.message);
    }
    return o || (o = I(Object.assign({}, F))), x = o, U = Date.now(), o;
  }
  async function D(t, s) {
    const o = await A(), e = Math.round(Date.now()), f = [o.static_param, String(e), t, String(s || "")].join(`
`), p = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(f)), r = Array.from(new Uint8Array(p)).map((h) => h.toString(16).padStart(2, "0")).join(""), g = r.split("").map((h) => h.charCodeAt(0)), u = (o.checksum_indexes || []).reduce((h, b) => h + (g[b] || 0), 0) + (o.checksum_constant || 0), m = o.format.replace("{}", r).replace("{:x}", Math.abs(u).toString(16));
    return { time: String(e), sign: m, cfg: o };
  }
  function R(t) {
    const s = t instanceof Uint8Array ? t : new Uint8Array(t);
    let o = "";
    for (let e = 0; e < s.length; e += 32768) o += String.fromCharCode.apply(null, s.subarray(e, e + 32768));
    return btoa(o);
  }
  function _(t, s) {
    if (!t) return "";
    const o = s.toLowerCase();
    for (const e in t) if (e.toLowerCase() === o && t[e] != null) return String(t[e]);
    return "";
  }
  function j(t) {
    return t ? t.drm && t.drm.manifest ? t.drm : t.files && t.files.drm && t.files.drm.manifest ? t.files.drm : null : null;
  }
  function T(t, s, o) {
    const e = s.signature && s.signature.dash || {}, f = s.manifest.dash, p = f.indexOf("?") >= 0 ? "&" : "?", r = f + p + "Policy=" + encodeURIComponent(e["CloudFront-Policy"] || "") + "&Signature=" + encodeURIComponent(e["CloudFront-Signature"] || "") + "&Key-Pair-Id=" + encodeURIComponent(e["CloudFront-Key-Pair-Id"] || "");
    return {
      mediaId: t.id,
      dashUrl: r,
      plainUrl: null,
      mediaJson: JSON.stringify(t).slice(0, 8e3),
      licensePath: "/api2/v2/users/media/" + t.id + "/drm/post/" + o + "?type=widevine",
      policyShort: /\.\.\./.test(e["CloudFront-Policy"] || "")
    };
  }
  async function v(t) {
    const s = localStorage.getItem("userId") || localStorage.getItem("user_id") || "", o = localStorage.getItem("bcTokenSha") || "", e = await A(), f = async (n) => {
      const { time: i, sign: c } = await D(n, s), l = { accept: "application/json, text/plain, */*", "app-token": e.app_token, "user-id": s, time: i, sign: c };
      o && (l["x-bc"] = o);
      const a = await C("https://onlyfans.com" + n, { headers: l }), y = await a.text();
      if (!a.ok) throw new Error("GET " + n + " -> " + a.status + " " + y.slice(0, 120).replace(/\s+/g, " "));
      return JSON.parse(y);
    }, p = (n, i) => {
      const c = n.media || n.data && n.data.media || [];
      for (const l of c) {
        const a = j(l);
        if (a && a.manifest) return { m: l, d: a };
      }
      if (n.posts && i) {
        const l = n.posts.find((a) => String(a.id) === String(i));
        if (l) for (const a of l.media || []) {
          const y = j(a);
          if (y && y.manifest) return { m: a, d: y };
        }
      }
      return null;
    };
    let r = null, g = null, u = null, m = [];
    for (const n of ["/api2/v2/posts/" + t, "/api2/v2/posts/" + t + "?skip_users=all"])
      try {
        const i = await f(n);
        i.author && i.author.id && (g = i.author.id);
        const c = p(i, t);
        if (m.push(n + " media=" + (i.media || []).length + " drm=" + !!c), c && (r = c, !/\.\.\./.test(((c.d.signature || {}).dash || {})["CloudFront-Policy"] || "")))
          break;
      } catch (i) {
        u = i.message, m.push(n + " ERR " + i.message);
      }
    if ((!r || /\.\.\./.test(((r.d.signature || {}).dash || {})["CloudFront-Policy"] || "")) && g)
      for (const n of [0, 10, 20]) {
        const i = "/api2/v2/users/" + g + "/posts?limit=10&offset=" + n + "&order=publish_date_desc&skip_users=all";
        try {
          const c = await f(i), l = p(c, t);
          if (m.push("feed@" + n + " posts=" + (c.posts || []).length + " drm=" + !!l), l && (r = l, !/\.\.\./.test(((l.d.signature || {}).dash || {})["CloudFront-Policy"] || "")))
            break;
        } catch (c) {
          m.push("feed@" + n + " ERR " + c.message);
        }
      }
    if (r) {
      const n = T(r.m, r.d, t);
      return console.log("[swap-drm] post " + t + " -> DRM media " + n.mediaId + " policyShort=" + n.policyShort + " [" + m.join(" | ") + "]"), n;
    }
    const h = await f("/api2/v2/posts/" + t), b = h.media || h.data && h.data.media || [], k = b.filter((n) => n.type === "video");
    for (const n of k) {
      const i = [], c = (d, w) => {
        typeof d == "string" && /^https?:\/\//.test(d) && i.push({ u: d, score: w });
      };
      if (n.videoSources && typeof n.videoSources == "object")
        for (const d of Object.keys(n.videoSources)) {
          const w = parseInt(d, 10);
          c(n.videoSources[d], Number.isFinite(w) ? w : 0);
        }
      if (n.files) {
        const d = { full: 1e4, source: 12e3, 720: 720, "720p": 720, 1080: 1080, "1080p": 1080 };
        for (const w of Object.keys(d)) {
          const S = n.files[w];
          typeof S == "string" ? c(S, d[w]) : S && typeof S == "object" && c(S.url, d[w]);
        }
      }
      const l = [], a = /* @__PURE__ */ new Set();
      for (const d of i.sort((w, S) => S.score - w.score))
        a.has(d.u) || /_frame_0|150x150|760x428|960x960/.test(d.u) || /\.(jpe?g|png|webp)(\?|$)/i.test(d.u) || (a.add(d.u), l.push(d.u));
      const E = l.filter((d) => /\.mp4(\?|$)|\/mp4\//i.test(d))[0] || l.find((d) => /\.m3u8/i.test(d)) || l[0] || null;
      if (E) return { mediaId: n.id, dashUrl: null, plainUrl: E, mediaJson: JSON.stringify(n).slice(0, 8e3), licensePath: null };
    }
    throw new Error("no drm + no video url in post " + t + " (media=" + b.length + "; " + m.join(" | ") + ")" + (u ? " lastErr=" + u : ""));
  }
  async function J(t, s, o) {
    const e = await A(!0), f = t.replace(/^https?:\/\/[^/]+/, ""), p = _(s, "user-id") || localStorage.getItem("userId") || localStorage.getItem("user_id") || "", r = Math.round(Date.now()), g = [e.static_param, String(r), f, String(p)].join(`
`), u = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(g)), m = Array.from(new Uint8Array(u)).map((a) => a.toString(16).padStart(2, "0")).join(""), h = m.split("").map((a) => a.charCodeAt(0)), b = (e.checksum_indexes || []).reduce((a, y) => a + (h[y] || 0), 0) + (e.checksum_constant || 0), k = e.format.replace("{}", m).replace("{:x}", Math.abs(b).toString(16)), n = {
      Accept: "application/json, text/plain, */*",
      "Content-Type": "application/octet-stream",
      "x-bc": _(s, "x-bc") || localStorage.getItem("bcTokenSha") || "",
      "app-token": e.app_token,
      "user-id": p,
      time: String(r),
      sign: k
    }, i = _(s, "x-of-rev");
    i && (n["x-of-rev"] = i);
    const c = _(s, "x-hash");
    c && (n["x-hash"] = c);
    const l = o ? Uint8Array.from(atob(o), (a) => a.charCodeAt(0)) : null;
    return { headers: n, bodyBytes: l, time: r, sign: k, path: f, userId: p };
  }
  async function L(t, s) {
    const o = localStorage.getItem("userId") || localStorage.getItem("user_id") || "", e = localStorage.getItem("bcTokenSha") || "", f = await J("https://onlyfans.com" + t, { "user-id": o, "x-bc": e }, s), p = await C("https://onlyfans.com" + t, { method: "POST", headers: f.headers, body: f.bodyBytes }), r = R(await p.arrayBuffer());
    if (!p.ok) throw new Error("license POST " + p.status);
    return r;
  }
  window.addEventListener("message", (t) => {
    t.source !== window || !t.data || t.data.pdCmd !== "license" || (async () => {
      const s = t.data.postId || null;
      if (t.data.challengeB64 && t.data.path) {
        let u = null, m = null;
        try {
          u = await L(t.data.path, t.data.challengeB64);
        } catch (h) {
          m = h.message, console.error("[swap-drm] pdGetLicense failed", h.message);
        }
        window.postMessage({ pdCmdResult: "license", b64: u, challengeB64: t.data.challengeB64, dashUrl: t.data.dashUrl || null, plainUrl: null, mediaId: t.data.mediaId || null, postId: s, path: t.data.path, resolveErr: m }, "*");
        return;
      }
      let o = null, e = null, f = null, p = null, r = null, g = null;
      if (s)
        try {
          const u = await v(s);
          o = u.licensePath, e = u.dashUrl, f = u.mediaId, p = u.plainUrl, r = u.mediaJson;
        } catch (u) {
          g = u.message;
        }
      window.postMessage({ pdCmdResult: "resolved", plainUrl: p, mediaJson: r, dashUrl: e, mediaId: f, postId: s, path: o, resolveErr: g }, "*");
    })();
  });
})();
