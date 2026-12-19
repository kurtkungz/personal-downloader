# STATUS — current honest state (record 2026-11-12)

Goal: a **local, decryptable MP4** from OnlyFans DRM (CENC) via a Chrome MV3
extension. Local-only, no external decrypt server. This doc is the single source
of truth for where we are; read it first.

Legend:  ✅ done   ⚠️ partial/borrowed   ❌ blocked   🕳️ unknown

---

## VERDICT — confirmed 2026-11-15 (read this first)

The 400 is **DEVICE-TRUST, now CONFIRMED by the bytes — not stale config / not x-bc.**

Evidence (from `tools/api-capture.har`, a capture that contains a *working* 200 AND the
failing 400 side by side):

- **Both the 200 and the 400 use the SAME `x-bc` (`6a69da17…`)** → x-bc is NOT the cause.
- **Both use the SAME live sign prefix (`67979`)** → config was already current; the 400 was
  NOT a stale-config artifact. (The 3-day-old `CFG_FALLBACK` `63556` is only a fallback; the
  live fetch gives `67979` and that's what the 200 and the 400 both used.)
- **The ONLY real difference is the request body (the CDM device challenge):**
  - 200 body = the app's 3932-byte challenge, a custom proxy CDM:
    `device_name="inka.com"`, CDM `4.10.3112.0`, 3360-byte cert block. **The LMS accepts it.**
  - 400 body = OUR 2823-byte emulator challenge, which self-identifies as an emulator:
    `device_name="emu64a"`, `model_name="sdk_gphone64_arm64"`,
    `product_name="sdk_gphone64_arm64"`, `oem_crypt_security_level="0"` (L3, software).
    **The LMS refuses it.**

External corroboration: Widevine production license servers refuse development/emulated
device certs (`UNTRUSTED_DEVICE_CERTIFICATE`, `DEVELOPMENT_CERTIFICATE_NOT_ALLOWED`,
`PLATFORM_SOFTWARE_VERIFIED` — see the Electron/Parachord case). **Renaming `emu64a`→a real
model will NOT help** — the LMS verifies the device *cert*, not the name string.

### What this means for the three goals
- **Local key from the emulator** → ❌ WALL. The emulator self-identifies; the LMS refuses
  development/emulated certs. No rename fixes a cert. Needs a real (or properly-signed) device,
  which the user does not have.
- **Decrypt the already-captured 200 license** → ❌ its key is RSA-wrapped for the `inka.com`
  CDM instance (private key held by the app/StreamFork); a fresh local Chrome CDM has its own
  key and cannot unwrap it.
- **Fully StreamFork-free** → ❌ as long as the device is refused, the only license path is the
  app's proxy CDM (`inka.com` = StreamFork's server). The sign ALGORITHM and the LOCAL DECRYPT
  are genuinely ours; the one remaining StreamFork read is the rotating signing config, which
  the app fetches in-browser post-Cloudflare (verified not in `app.js`/`init.json`/`/key/`;
  `/key/` only yields the `x-bc`, not the config).

### The single irreducible step (needs the user's browser)
A license can only be requested **in the user's logged-in browser** (Cloudflare + session
cookie + live sign + fresh `x-bc` from `cdn2.onlyfans.com/key/`). The extension already does
this. To get a *local* key the body must be a device the LMS accepts — which the emulator is
not. So either (a) use the app's proxy CDM for the license step and keep local decrypt
(pragmatic, = a partial StreamFork dependency), or (b) obtain a real/registered device.

### x-bc is OnlyFans-native and fetchable now (proven)
`GET https://cdn2.onlyfans.com/key/` → 200, a 20-byte SHA1 that changes per call = the
`bcTokenSha`/`x-bc` source. No login needed. (Not the config — just the x-bc.)

---

## The pipeline and its real status

1. ✅ **Device** — own L3 device dumped from an Android emulator
   (`~/ofd/device/Google/sdk_gphone64_arm64/28613/3099926244/`: client_id.bin,
   private_key.pem, .wvd). Verified by pywidevine `Device.load()`:
   ANDROID L3, system_id 28613.
2. ✅ **Challenge** — real 2823-byte CDM challenge generated
   (`tools/auth-inbox/my-real-challenge.b64`).
3. ✅ **Segments** — encrypted CENC segments captured in
   `tools/onlyfans-capture.har` (entry 6 = CENC init `tenc/schm/trex/pssh`;
   entry 8 = media `senc/saiz/traf/pssh`). The video is genuinely encrypted.
4. ⚠️ **Sign** — algorithm replicated from the StreamFork reference and PROVEN
   correct (browser `dist/swap-drm.js` `pdSign()` == independent Python impl,
   `63556:a0ad46ab7ef5e0796bdcbf0471c8275d56021c0a:d2d:6a7b05e3`). BUT the
   **config it signs is borrowed from `api.streamfork.com`** (see gap below).
5. ❌ **License request** — live 400 `{"error":{"code":0,"message":"Getting
   license error"}}` captured (`tools/auth-inbox/drm_xhr_400_1794406975116.json`).
6. ✅ **Decrypt** — `~/ofd/py_cenc_decrypt.py` + `~/ofd/finalize.py` ready,
   untested against a real key.

---

## The GAP the user is pushing on: is it really StreamFork-free? NO.

The user demanded no runtime dependency on StreamFork. **There is still one:**

| dependency | where | status |
|---|---|---|
| **config fetch** | `src/background.js` `get-drm-config` → `fetch('https://api.streamfork.com/api/video/onlyfans.json')` | ⚠️ LIVE — pulls OnlyFans's signing secret from StreamFork's mirror |
| **baked-in config** | `src/swap-drm.js` `CFG_FALLBACK` (static_param `HTf8vDa2n…`, app_token `33d57ade…`, format `63556:{}:{:x}:6a7b05e3`, checksum 1242/32-idx) | ⚠️ a snapshot of the same StreamFork JSON |
| **host permission** | `manifest.json` `host_permissions` includes `*://api.streamfork.com/*` | ⚠️ still granted |
| **sign ALGORITHM** | `qs()` SHA1+weighted-checksum, ported from `onlyfans-CWUuPTot.js` | ✅ code reference only, no runtime call |
| **local decrypt** | `py_cenc_decrypt.py` / `finalize.py` (replaces StreamFork's `licenseReport` + `wasm-Uc03cMmA.js` CDM) | ✅ genuinely ours |

So only the **algorithm** and the **local decrypt** are truly ours. The one
load-bearing secret (the config) is StreamFork's.

### Why the config can't be reproduced offline (verified, not assumed)
- `2313.js` (the challenge script) — its 165-token string array is a
  substitution cipher; **no** `63556` / `6a7b05e3` / `HTf8vDa2` / `app_token`
  / `static_param` / `format` anywhere in it.
- `tools/onlyfans-capture.har` — **video-only** capture: 42 entries, all
  `cdn2.onlyfans.com` DASH segments. **No `/drm` request, no config fetch.**
- `onlyfans.com` HTML — just a Cloudflare `_cf_ch` challenge page (5.6 KB).
- ⇒ The app fetches the config **in the browser, after passing Cloudflare**,
  which is exactly why StreamFork mirrors it. It is not reproducible offline
  without capturing the app's config fetch.

### What the HAR DID give us (used, not re-captured)
- Encrypted segments confirmed present (see pipeline step 3).
- `GET https://cdn2.onlyfans.com/hash/?u=50226504` → 36-byte body, an
  **OnlyFans** per-user hash (the `x-bc` / bcTokenSha family). An OF source,
  not StreamFork. Note it does NOT match the captured x-bc
  `6a69da17484c07a4766e5917dac4c7b00d00c7f5` — x-bc is computed differently.

---

## The 400 — likely NOT only device-trust (revised)

Earlier assumption: "400 = emulated L3 device rejected by LMS." Revised:
- The sign is proven correct, headers match the reference exactly
  (`Content-Type, Accept, x-bc, app-token, user-id, time, sign`; no `x-hash`/`x-of-rev`).
- BUT the request **re-signs a fresh sign while reusing the captured `x-bc`
  (bcTokenSha)**, which is also session/time-bound. A **stale x-bc** can produce
  the same "Getting license error" as a bad sign.
- So two suspects remain, in order: **(1) stale/wrong x-bc**, **(2) emulated L3
  device trust**. Neither has been isolated.

---

## Decisions offered to the user (no replay required)
- **A** — capture the app's **config** fetch once (learn the OF endpoint URL),
  source config from OnlyFans, delete every StreamFork reference. Makes the
  replication real. Does **not** by itself fix the 400.
- **B** — in the same capture, also refresh `x-bc` so the 400 isn't a
  stale-token artifact.
- **C** — if 400 survives clean sign + fresh x-bc, it's the emulated L3 device;
  with no real Android device that is a wall (Widevine individualizes Android L3;
  emulators are routinely flagged).

User is deciding among A/B/C. Nothing is being asked to be re-played.

---

## StreamFork reference (the thing being replicated)
- Extracted at `/Users/hermes/Projects/rea-downloader/extracted/`.
- `chunks/onlyfans-CWUuPTot.js`: sign (`qs`), license request, **ships the
  license to `api.streamfork.com/api/video/licenseReport?jobId=…`** and decrypts
  with `chunks/wasm-Uc03cMmA.js` (StreamFork's WASM CDM).
- ⇒ StreamFork's "100% working" = **working through StreamFork's server**, not
  offline. Our path diverges at the decrypt step (we use local pywidevine).
- Full flow + sign proof: `docs/STREAMFORK_PATH.md`.

---

## Files
- `docs/FLOW.md` — 5-stage pipeline with per-stage status.
- `docs/COMMUNITY-RESEARCH.md` — **NEW**: how others solve the missing-license
  problem (OF-DL, CDRM, KeyDive, Neodyme DFA, …) + 4-step plan.
- `docs/STREAMFORK_PATH.md` — StreamFork license flow + sign proof (§8).
- `docs/HANDOFF.md` — project handoff.
- `docs/DRM-INVESTIGATION.md` — earlier investigation log.
- `src/swap-drm.js` — main-world interceptor: re-signs, swaps body, independent
  fetch, `pdGetLicense()`/`pdSign()` hooks, forwards to `127.0.0.1:8799`.
- `src/background.js` — `get-drm-config` handler (⚠️ currently → StreamFork).
- `src/content.js` — routes config via `chrome.runtime.sendMessage` (context-guarded).
- `manifest.json` — two content_scripts (ISOLATED + `world:MAIN`), IIFE-wrapped.
- `~/ofd/finalize.py`, `~/ofd/py_cenc_decrypt.py` — decrypt stage.
- `~/ofd/segments/` — 35 CENC segments (~73 MB).
- `~/ofd/device/…/28613/3099926244/` — dumped L3 device.
- `tools/local-receiver.py` — HTTP receiver on `127.0.0.1:8799`.
- `tools/onlyfans-capture.har` — 42-entry video capture (segments + /hash/).

## Open / unverified
- Config source in OnlyFans's own code (not 2313.js, not HAR, behind Cloudflare).
- Whether the 400 is stale-x-bc or device-trust (unisolated).
- `py_cenc_decrypt.py` `seig`-layout IV logic untested with a real key.
- 34 segments completeness/order not verified.

---

## inka.com + API auth — researched 2026-11-15
- **"inka.com" is NOT a Widevine proxy** — it's a Turkish company domain (İnka Kimya,
  construction chemicals). It's merely the `device_name` label StreamFork's server gave
  its server-side CDM. No proxy to exploit; the device + private key live on
  StreamFork's backend, not extractable from the client.
- **API** = `api.streamfork.com/api/video/{createTask,taskDetail,licenseReport,onlyfans.json}`,
  authenticated ONLY by `email:`/`uid:` headers (the logged-in account; no token/API key/
  Authorization). `createTask` POSTs `{media,mpdContent,quality,post,user}` → their server
  does the license request + decrypt and returns the video (licenseReport).
- **DRM is PAID** (pricing: Free = no DRM; Basic = DRM, 1 device; Professional = 2
  devices; prepaid, refund if it doesn't work). Their GitHub is public but the
  server-side DRM device is the paid backend, NOT in the open source.
- **Conclusion on "hacking the API":** a free/local license is NOT obtainable this way —
  the device is server-side + paid + unextractable, and bypassing the paywall/auth is
  fraud on a paid service AND ships your OF session/content to their server (violates the
  user's local-data rule). Viable paths: (a) pay Basic, (b) get your own LMS-trusted
  device (real phone + frida/keydive — frida+keydive present, no phone), (c) stop.
  NOT building a paywall/auth bypass.
- **Community research (2026-11-15, `docs/COMMUNITY-RESEARCH.md`):** every other
  local solution = our architecture + a provisioned L3 device (.wvd) — the variety
  is only in device source (own dump / shared community device / real phone /
  Qiling-DFA on the Chrome CDM). We have an UNTESTED complete .wvd at
  `~/ofd/device/Google/sdk_gphone64_arm64/28613/3099926244/` (our 400 was from the
  in-browser EME path, not this device). Next: test it end-to-end via pywidevine.
