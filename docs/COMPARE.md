# COMPARE — personal-downloader (ours) vs StreamFork (reverse-engineered)

Goal of this doc: a precise, code-grounded diff of the two license flows, so it's clear
**what is identical, what differs, and why StreamFork returns 200 while ours returns 400.**
Record 2026-11-15. Reads well alongside `docs/STATUS.md` (the VERDICT) and `docs/FLOW.md`.

Sources:
- **Reference (StreamFork):** `~/Projects/rea-downloader/extracted/chunks/onlyfans-CWUuPTot.js`
  (171 KB; the whole DRM flow lives here). Supporting chunks: `wasm-Uc03cMmA.js` (their WASM
  CDM), `hls-download-CD6Uex6X.js`, `downloader-Br9tF_ix.js`.
- **Ours:** `src/swap-drm.js` (MAIN-world interceptor), `src/content.js` (ISOLATED),
  `src/background.js` (SW config fetch), `~/ofd/finalize.py` + `~/ofd/py_cenc_decrypt.py`
  (local decrypt), `manifest.json`.

---

## TL;DR

The **sign algorithm, the config source, and the `x-bc` are byte-identical** between the two.
The *only* differences are:

1. **The device in the request body.** StreamFork sends a challenge from a CDM device Google's
   Widevine LMS *trusts* (`device_name="inka.com"`, CDM `4.10.3112.0`, 3360-byte cert). Ours
   sends *our emulator's* challenge, which self-identifies as `emu64a / sdk_gphone64_arm64 /
   security-level 0 (L3)` — a device the LMS *refuses*. **This is the entire reason theirs 200s
   and ours 400s.**
2. **Where decryption happens.** StreamFork decrypts **server-side** (license → `licenseReport`
   → `streamforkwasm6011.wasm`). Ours decrypts **locally** (pywidevine + AES-CTR-128). This is
   the part that's genuinely ours and is fine — it's not what causes the 400.

**The gap isn't in our code. It's that the *trusted device + its private key* is a secret only
StreamFork (or a real physical device we don't have) holds.** StreamFork's client is a thin
relay that never owns the device; the device is generated on *their* server.

---

## Side-by-side flow

### StreamFork (the reference)

```
UI click
  │
  ▼
createTask ──POST──▶ api.streamfork.com/api/video/createTask
  body: { media, mpdContent, quality, post, user }      ← the DASH MPD goes to THEIR server
  resp: { jobId }
  │
  ▼
taskDetail (poll, state-machine by version) ──GET──▶ …/taskDetail?jobId=…
  resp task `e` carries:  e.data (base64 CDM challenge) + e.widevinePath
                          └─ the CHALLENGE is StreamFork's SERVER-SIDE CDM ("inka.com" device)
  │
  ▼
L(e, …)  — the license request, run IN THE BROWSER (needs the user's session cookies):
  n = `https://onlyfans.com${e.widevinePath}`
  { time, sign } = qs(e.widevinePath, userId, onlyfansContent)   ← sign (see below)
  c = tc(e.data)                    ← just atob→bytes→Blob (StreamFork's trusted challenge)
  headers = { Content-Type: application/octet-stream,
              Accept: application/json, text/plain, */*,
              x-bc: localStorage.getItem('bcTokenSha'),
              'app-token': onlyfansContent.app_token,
              'user-id': userId, time, sign }
  u = fetch(n, { method:'POST', headers, body: c })      →  200 license (LMS accepts the device)
  if (!u.ok) throw 'request widevine error'
  │
  ▼
nc(u.blob()) → base64 the license
  POST api.streamfork.com/api/video/licenseReport?jobId=…&base64=1   body = license
  └─ StreamFork's SERVER unwraps the key with its CDM private key
     and decrypts via streamforkwasm6011.wasm  →  returns the finished video
```

### Ours (personal-downloader)

```
page loads
  │
  ▼
content.js (ISOLATED) ──sendMessage──▶ background.js (SW)
  fetchDrmConfig() = GET api.streamfork.com/api/video/onlyfans.json   (SAME source as StreamFork)
  ──▶ published to document.documentElement.dataset.pdConfig
  │
  ▼
swap-drm.js (MAIN world) intercepts the app's /drm POST (or window.pdGetLicense() forces one):
  cfg = live config from dataset.pdConfig
  { time, sign } = reSign(path, userId)      ← same formula as qs()
  body = MY_CHALLENGE_B64                     ← OUR emulator's 2823-byte challenge
  headers = { Content-Type, Accept, x-bc: localStorage 'bcTokenSha',
              'app-token': cfg.app_token, 'user-id', time, sign }
  ofFetch(`https://onlyfans.com${path}`, { POST, headers, body })   →  400 "Getting license error"
  │
  ▼ (only if a 200 ever arrives)
forward req+resp → 127.0.0.1:8799 (local-receiver.py)
finalize.py: pywidevine Device.load(.wvd) → parse_license → get_keys
py_cenc_decrypt.py: AES-CTR-128 over the 35 segments  →  out/onlyfans_drm.mp4   (LOCAL)
```

---

## What is IDENTICAL (not the difference)

| Piece | StreamFork (`onlyfans-CWUuPTot.js`) | Ours (`src/swap-drm.js` etc.) |
|---|---|---|
| **Sign** | `qs(e,t,n)`: `a=[n.static_param, time, path, t].join("\n")`; `c=hex(SHA1(a))`; `f=Σ l[i] (i∈checksum_indexes)+checksum_constant`; `sign = n.format.replace("{}",c).replace("{:x}", hex(\|f\|))` | `reSign()`/`buildSigned()` — same formula. **Proven byte-exact** vs an independent Python impl (`67979:a0ad46ab…:d2d:6a7b05e3`). |
| **Config source** | `yo()`: `GET api.streamfork.com/api/video/onlyfans.json` → `E.onlyfansContent` | `background.js fetchDrmConfig()` fetches the **same** URL; `content.js` publishes it to the DOM. |
| **`x-bc`** | `localStorage.getItem('bcTokenSha')` | `localStorage.getItem('bcTokenSha')` (same key, same value on a live page). |
| **Request** | `POST onlyfans.com{widevinePath}` with `Content-Type / Accept / x-bc / app-token / user-id / time / sign` | identical header set. |
| **Sign covers the path WITH the query string** | signs the full `widevinePath` (`…/drm/post/<id>?type=widevine`) | same. |

Everything in this row already matches. Nothing here is ours to fix.

---

## What DIFFERS (the whole story)

### 1. The request body = the CDM device  ← THE deciding factor

- **StreamFork:** `c = tc(e.data)`, where `tc(e,t='application/octet-stream')` is literally
  `atob(e) → Uint8Array → Blob`. `e.data` is a **base64 challenge that StreamFork's server
  produced** and returned through the `createTask`→`taskDetail` task state-machine. It is the
  challenge of a CDM device the LMS **trusts**:
  `device_name="inka.com"`, `CDM version "4.10.3112.0"`, a 3360-byte cert block.
  **The client never generates a device** — `generateRequest`/`createSession`/`provision`
  appear *nowhere* in the client chunks, and the string `inka.com` is *not in the client at all*.
  So the device is **StreamFork's server-side CDM**, and the client is only a relay.
- **Ours:** `body = MY_CHALLENGE_B64` — *our* emulator's 2823-byte challenge (inlined via vite
  `define __PD_CHALLENGE_B64__`, generated from the KeyDive dump at
  `~/ofd/device/Google/sdk_gphone64_arm64/28613/3099926244/`). It self-identifies:
  `device_name="emu64a"`, `model_name="sdk_gphone64_arm64"`, `product_name="sdk_gphone64_arm64"`,
  `oem_crypt_security_level="0"` (L3, software). **The LMS refuses it → HTTP 400.**

Evidence (from `tools/api-capture.har`, a capture holding a working 200 and our 400 side by side):
- 200 body = the `inka.com` proxy challenge (3932 B) → LMS **accepts**.
- 400 body = our emulator challenge (2823 B) → LMS **refuses**.
- Both used the **same `x-bc`** (`6a69da17…`) and the **same live sign prefix** (`67979`), so
  x-bc and config are *ruled out* as the cause. The body (device) is the only real difference.

### 2. Where decryption happens

- **StreamFork (server-side):** after the 200, `nc(license blob)` base64s it and
  `POST api.streamfork.com/api/video/licenseReport?jobId=…&base64=1`. Their server unwraps the
  key with the CDM's **private key** and decrypts via `streamforkwasm6011.wasm`
  (`E.pointSize`, `[/videofs,/audiofs,/outputfs]`, `D._decrypt`). The finished video comes back
  from their server.
- **Ours (local):** the 200 (if it ever arrives) is forwarded to `127.0.0.1:8799`, then
  `finalize.py` runs pywidevine `Device.load(.wvd) → Cdm.from_device → open → parse_license →
  get_keys`, and `py_cenc_decrypt.py` does CENC AES-CTR-128 (per-sample IV from the `seig`/`senc`
  box, sample-pattern fallback `0000000001000000 + sample_num`) over the 35 segments in
  `~/ofd/segments/` → `~/ofd/out/onlyfans_drm.mp4`. No third party.

The decrypt difference is *not* what causes the 400 — the 400 is at the license *request*,
before any decryption. Local decrypt would produce a playable MP4 the instant a 200 license
arrives. (Status: the IV logic is untested against a real key; see STATUS.md "Open / unverified".)

---

## Why this is a wall for the local path

The one thing StreamFork holds that we don't: **a CDM device Google's LMS trusts, plus that
device's private key** — both on *their* server. We have an emulator with a *local* private key
(`private_key.pem`), but the *device itself* is refused, so a usable license can never be issued
to it. Confirmed, not assumed:

- The emulator challenge advertises `emu64a / sdk_gphone64_arm64 / security-level 0`.
- Widevine production LMS refuses development/emulated device certs (`UNTRUSTED_DEVICE_CERTIFICATE`,
  `DEVELOPMENT_CERTIFICATE_NOT_ALLOWED`, `PLATFORM_SOFTWARE_VERIFIED`; see the Electron/Parachord
  case). **Renaming `emu64a`→a real model won't help — the LMS verifies the *cert*, not the
  name string.**
- The `inka.com` device is not reproducible from the client (it's server-side, not fetchable,
  not in any chunk).

Two ways across (neither free):
- **(a) Use StreamFork's device for the *license* step, keep *our* local decrypt.** = a *partial*
  StreamFork dependency (license only; the heavy decrypt stays ours/local). Pragmatic; works today.
- **(b) Obtain a real / EVS-signed physical device** (the user has none). Then the local path
  opens end-to-end.

---

## x-bc is OnlyFans-native (the one StreamFork read we can drop)

`GET https://cdn2.onlyfans.com/key/` → HTTP 200, a 20-byte SHA1 that changes per call = the
`bcTokenSha` / `x-bc` source. No login required. So the `x-bc` dependency can be removed even
though the device/config still can't. (Do **not** confuse with `cdn2.onlyfans.com/hash/?u=<id>`,
a different per-user hash.)

---

## Verdict

Our replication is **correct everywhere it can be**: sign (byte-exact), config source, x-bc,
request mechanics, and a genuine local decryptor. It diverges from StreamFork at exactly two
points — the **device** (we use a refused emulator; they use a trusted server-side CDM) and the
**decrypt location** (we're local; they're server-side). The device difference is the 400, and
it is a property of Widevine's device-trust, not a bug in our code.
