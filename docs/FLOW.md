# OnlyFans CENC → MP4 — CURRENT FLOW (as of this test)

Goal: take a DRM-protected OnlyFans video and produce a locally-decryptable MP4,
staying local (no external decrypt server, no cloud).

Legend:  [DONE] done on this machine   [LIVE] wired, untested   [WALL] hard blocker   [PROVEN] verified

```
GOAL:  onlyfans DRM video  ──▶  decryptable MP4   (local only)

STAGE 1  DEVICE DUMP                     [DONE]
   Android emulator (sdk_gphone64_arm64, Widevine L3 / software)
        │  frida-server (root, foreground)  +  keydive -kw -a  (real playback triggers it)
        ▼
   ~/ofd/device/.../28613/3099926244/   :  client_id.bin, private_key.pem, <cert>.wvd
   pywidevine Device.load()  ──▶  ANDROID L3, system_id 28613   ✓  [PROVEN]

STAGE 2  OUR CHALLENGE                   [DONE]
   pywidevine  Cdm.from_device().generateRequest(PSSH)
   PSSH = 00707373680000000a0eed98e8...   KID = 396bb8fb9213dc41b45fd2b3 (matches the content)
        ▼
   ~/ofd/auth-inbox/my-real-challenge.b64   (2823 B = OUR device cert chain + PSSH)

STAGE 3  IN-BROWSER LICENSE REQUEST       [LIVE → returns 400]
   On onlyfans.com the app POSTs  /api2/v2/users/media/<mediaId>/drm/post/<licenseId>?type=widevine
   Our MV3 extension (MAIN-world swap-drm.js, bypasses the CSP) hijacks that request:

   (A) content.js ──chrome.runtime.sendMessage──▶ background.js
         background fetches the live signing config (extension origin, NOT CORS-blocked)
         ──▶ published into <html data-pd-config=...>

   (B) swap-drm.js reads data-pd-config and RE-SIGNS exactly like the reference's qs():
         a  = static_param \n time \n path \n user-id        (path INCLUDES ?type=widevine)
         sign = format.replace("{}",  SHA1(a)_hex)
                    .replace("{:x}", hex( Σ SHA1hex[i] @ checksum_indexes + checksum_constant ))
         body = swap the app's challenge  ─▶  OUR 2823-byte challenge
         send same-origin POST  (cookies attach; time+sign+user-id+x-bc fresh)
        │
        ▼
   OnlyFans returns  ──▶  captured to  127.0.0.1:8799  ──▶  tools/auth-inbox/drm_xhr_400_*.json
        │
        ├─ 200 ─▶ license bytes (content key, RSA-wrapped for OUR device) ─▶ STAGE 4
        └─ 400 "Getting license error"        ◀── WE ARE STUCK HERE

STAGE 4  DECRYPT (LOCAL)                 [PREPARED, not run — needs the 200]
   ~/ofd/finalize.py     newest drm_*.json ─▶ pywidevine parse_license() ─▶ get_keys()
   ~/ofd/py_cenc_decrypt.py   AES-CTR-128 per-sample IV from the CENC 'seig' box
        │   decrypts  init.m4s + 34 media_*.m4s  (~73 MB, ~/ofd/segments/)
        ▼
   ~/ofd/out/onlyfans_drm.mp4   ✅ playable, local

STAGE 5  TEARDOWN (after success)
   delete emulator/AVD/SDK/venv/frida-server ;  KEEP the device key + the MP4
```

## What the reference (StreamFork) actually does — read in its source
It is NOT fully local. In `extracted/chunks/onlyfans-CWUuPTot.js`:
   1. config  :=  GET https://api.streamfork.com/api/video/onlyfans.json   (their paid API)
   2. sign    :=  qs(path, user-id, config)      // SHA1+checksum, body NOT covered
   3. POST    https://onlyfans.com/drm/post/<id>  (body = its device challenge) ─▶ license
   4. POST    https://api.streamfork.com/api/video/licenseReport   ─▶  THEIR SERVER
   5. decrypt = StreamFork's WASM CDM (wasm-Uc03cMmA.js), not local

=> "100% working" = working THROUGH StreamFork's server + WASM. Not offline with your own device.

## What is PROVEN (not assumed)
- Sign algorithm correct: our shipped dist/swap-drm.js produced
  63556:a0ad46ab7ef5e0796bdcbf0471c8275d56021c0a:d2d:6a7b05e3,
  and an independent Python impl of the same algorithm produced the identical string.
- Path includes ?type=widevine (the reference signs the full widevinePath).
- Header set matches the reference (no x-hash / x-of-rev required).
- Config value from the live endpoint is current and correct.

## Current blocker (the 400)
With a PROVEN-correct sign and matching headers, the only variable left that the sign
does NOT cover is the DEVICE inside the body. Google's Widevine LMS is built to refuse
emulated/virtualized devices; our single L3 device is from an emulator. So the 400 is
most likely DEVICE-TRUST, which re-signing or config-sourcing cannot fix.

## Open decision (needs the user)
 1. Confirm device-trust: send the APP'S OWN 354-B body (which the LMS accepts) with a
    re-signed sign. 200 => device-trust proven; 400 => a bug we haven't found.
 2. Get a license from a REAL (non-emulated) L3 device  — user has none available.
 3. Use the reference's server path (StreamFork licenseReport + WASM) — breaks local-only.
 4. Stop: the emulated device can't be licensed locally.

## Notes / corrections learned
- The early 400s were a STALE sign (body swapped, time/sign not recomputed). Fixed by
  re-signing with the live config. NOT the cause now.
- Config is NOT in 2313.js (searched: no SHA-1, no config values) — it's fetched from an
  OnlyFans endpoint / main bundle. Using StreamFork's mirror is a robustness flaw, not the
  400 cause (the value it serves is correct).
- The sign does NOT cover the body, so the body is free to be our challenge — this is the
  entire basis of the approach.
