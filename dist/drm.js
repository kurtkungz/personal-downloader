async function m(t, n, e, r) {
  console.log("[personal-downloader] Decrypting DRM content...");
  const [c, s] = await Promise.all([
    fetch(t, { credentials: "include" }),
    fetch(n, { credentials: "include" })
  ]), d = await c.arrayBuffer(), y = await s.arrayBuffer(), o = p(e), a = new Uint8Array(16), u = await i(o, a, d), l = await i(o, a, y), f = await w(u, l);
  b(f, r || "decrypted-video.mp4");
}
function p(t) {
  const n = new Uint8Array(t.length / 2);
  for (let e = 0; e < n.length; e++)
    n[e] = parseInt(t.substr(e * 2, 2), 16);
  return n;
}
async function i(t, n, e) {
  const r = await crypto.subtle.importKey(
    "raw",
    t.buffer,
    "AES-CBC",
    !1,
    ["decrypt"]
  );
  return await crypto.subtle.decrypt(
    { name: "AES-CBC", iv: n.buffer },
    r,
    e
  );
}
async function w(t, n) {
  const e = new Uint8Array(t.byteLength + n.byteLength);
  return e.set(new Uint8Array(t), 0), e.set(new Uint8Array(n), t.byteLength), new Blob([e], { type: "video/mp4" });
}
function b(t, n) {
  const e = URL.createObjectURL(t), r = document.createElement("a");
  r.href = e, r.download = n, r.click(), URL.revokeObjectURL(e);
}
export {
  m as decryptDRM
};
