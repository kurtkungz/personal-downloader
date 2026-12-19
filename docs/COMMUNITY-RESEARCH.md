# Community research: getting a Widevine license without our own device

Date: 2026-11-15. Companion to `STATUS.md` (the 400 verdict) and `COMPARE.md`
(our flow vs StreamFork). Question answered here: *"we're missing the license key —
others have solved this; what are the known ways?"*

## TL;DR

Everyone who solves this locally has the SAME architecture we built:
pywidevine (or equivalent) + **a provisioned L3 device** (client_id blob + RSA
private key, shipped as `.wvd`) → challenge → signed license POST → parse license
locally → `KID:KEY` → mp4decrypt/ffmpeg. The community's entire variety is in
**where the device comes from**. We never tested our own dumped `.wvd`
end-to-end (our 400 was from the in-browser EME path).

## What we already have locally (found during this research)

- `~/ofd/device/Google/sdk_gphone64_arm64/28613/3099926244/`
  - `google_sdk_gphone64_arm64_18.0.0@340720000_cafa9bc2_28613_l3.wvd` ← complete pywidevine device
  - `client_id.bin`
  - `private_key.pem`
- `~/ofd/device_from_log/private_key.pem` (1679 B, RSA) — provenance unclear, second copy
- Playwright Chrome-for-Testing CDM 4.10.3112.0 at
  `~/Library/Caches/ms-playwright/chromium-1254/.../WidevineCdm`

Our emulator dump is a valid, complete L3 device per pywidevine's format.
Never exercised against the OF license URL.

## Community projects (what others built)

### 1. OF-DL (sim0n00ps/OF-DL, C#) — the mainstream OF-DRM tool
- Architecture: yt-dlp + ffmpeg + mp4decrypt + **local CDM** (pywidevine-style).
- CDM config: `device_client_id_blob` + `device_private_key` in
  `cdm/devices/chrome_1610/` (legacy folder name; "chrome_1610" = the old
  Windows CDM version those dumps came from).
- How users get the two key files:
  a) Manual Android-Studio emulator dump (VideoHelp thread) + batch scripts
     in the L3-Dumping repo.
  b) **OF-DL Discord bot** — join their Discord, DM the bot, receive the two
     key files (a shared community device).
  c) Fallback: **`POST https://cdrm-project.com/wv`** with
     `{license, headers (signed), pssh, buildInfo, proxy, cache}` → returns the
     `KID:KEY` string. Endpoint verified ALIVE 2026-11-15 (HTTP 200). This is
     a hosted shared device — license is fetched by their server, key returned
     as text (privacy: headers+pssh transite their server, video download stays local).
- Fallback mirror mentioned: `https://ofdl.tools/`.

### 2. CDRM project (cdrm-project)
- `remote-cdm.cdrm-project.com/remote_cdm` — hosted **Remote CDM** (`remote.json`
  with a shared provisioned device). WidevineProxy2's README sends users here.
- 2026-11-15 probe: endpoint failed with a TLS/SNI error from this machine
  (`tlsv1 unrecognized name`) — possibly dead, SNI-sensitive, or needs browser
  TLS fingerprint. Unverified.

### 3. KeyDive (hyugogirubato/KeyDive, MIT, 308 commits, v3.0.0 Jun 2025)
- Successor to wv-dumper; the current standard for dumping L3 keys.
- `pip install keydive` → `keydive -kw -a player`: auto-installs Kaltura DRM
  test app, provisions Widevine if needed, hooks frida, saves
  `client_id.bin` + `private_key.pem` (+ `.wvd` export).
- Works SDK 21–16 (frida-server ≥16.6 for SDK>33).
- Canonical guide: VideoHelp "Dumping Your own L3 CDM with Android Studio"
  (27 pages of field notes: frida version-matching, protobuf conflicts,
  L1-provisioning-incomplete fix via liboemcryptodisabler Magisk module, etc.)
- **Community consensus: emulators work for many LMS but stricter ones
  (VdoCipher, Amazon, and — for us — OF) reject them; a physical phone is the
  reliable dump.** This matches our confirmed 400.
- Physical phone recipe: root + Magisk + MagiskFrida + LiboemCryptoDisabler
  modules → `keydive -aw`.

### 4. OF-Scraper (datawhores) & UltimaScraperAPI (UltimaHoarder)
- Same pattern, Python: `manual` mode = pywidevine with user-supplied
  `private_key` + `client_id`; `cdrm` mode = POST to CDRM endpoint.
- UltimaScraperAPI additionally shows the exact OF license URL shape:
  `onlyfans.com/api2/v2/users/media/{MEDIA_ID}/drm/{RESPONSE_TYPE}/{CONTENT_ID}?type=widevine`
  (omit response_type/content_id for mass messages) — matches ours.
- Decryption via Bento4 `mp4decrypt --key KID:KEY` (we use AES-CTR directly —
  equivalent).

### 5. HellYes (MalMen/HellYes, ext of vinefeeder/HellYes)
- MV3 extension that auto-captures MPD URLs + Widevine license requests via
  native messaging → local Python (pywidevine + device.wvd) does the rest.
- Closest design cousin to our `swap-drm.js` + receiver. Confirms the
  "capture in browser, CDM locally" pattern is the community's shape.

### 6. WidevineProxy2 (GetWVKeys / fireattack forks)
- MV3 extension, GUI. Intercepts EME challenge, **replaces it with a challenge
  from a supplied device** (.wvd or remote.json), retrieves keys from the
  license response. "Bypasses hashes, one-time-tokens and license wrapping."
- Device sources: user's own .wvd, CDRM remote CDM, or the VideoHelp dump guide.

### 7. widevine-l3-decryptor (tbodt / tomer8007, 2020–2022)
- Historical: reversed the **old Windows** `widevinecdm.dll` 4.10.1610.0 and
  hooked EME in a Chrome extension to log decrypted keys plaintext.
- tomer8007's wiki documents the license-unwrap chain (session_key RSA-OAEP
  → CMAC-derived enc key → content keys) — the same math pywidevine implements.
- Relevance: proves the browser-CDM route worked when the CDM was old
  enough; the modern Chrome CDM obfuscation made direct key extraction hard —
  which is why everyone moved to "dump a device + pywidevine" instead.

### 8. Neodyme — "Diving into the depths of Widevine L3" (Oct 2025) ★ out-of-box
- Breaks L3 **without a phone and without frida-on-device**:
  - Loads `liboemcrypto.so` into **Qiling** (ARM emulation) on the host.
  - **Differential Fault Analysis (DFA)** on the obfuscated keybox crypto
    to recover the keybox → device key.
  - Notes: Qiling is non-reproducible without hooking getrandom/clock to
    constants; Widevine reads `ro.serialno` and other device properties,
    so the emulated environment must present consistent device identity.
- Also documents: L2/L1 keys live in TEE (not exportable); L3 keybox in
  memory is findable by magic `kbox` + CRC-32 (per "Exploring Widevine for
  Fun and Profit", arXiv:2204.09298).
- Implication for us: our **Playwright Chrome CDM (4.10.3112.0)** could in
  principle be turned into a provisionable local device with this technique —
  no new hardware, fully local. Research-grade effort (days), not an hour.

## Two corrections / refinements to earlier beliefs

1. **License-server gating may include CDM VERSION, not just device identity.**
   The `chromecdm` project (Yondaime-kun) reports:
   `Chrome 145 / CDM 4.10.2934.0 → ACCESS_DENIED` vs
   `Chrome 155 / CDM 4.10.3112.02 → update-ok`. Our .wvd is
   `18.0.0@340720000` (a specific emulator CDM build). Whether OF's LMS
   rejects on device-build info, on cert trust, or on CDM version is not yet
   isolated — testing the .wvd (plan Step 1) will tell.
2. **"Shared devices get revoked periodically"** (chromecdm, OF-DL, VideoHelp
   all agree). Any shared-device path (CDRM, Discord bot) is a *rotation*
   game: swap the .wvd when the LMS starts refusing it. That is an accepted,
   known property of this whole tool class, not a defect.

## Plan (cheapest → most out-of-box)

| Step | What | Effort | Outcome if it works |
|---|---|---|---|
| **1. Test our own .wvd** | pywidevine `Cdm.from_device(~/ofd/device/.../28613/3099926244/*.wvd)` → challenge → POST to OF license URL with our own sign (formula + config already ours) → `parse_license` locally | ~1 h | Validated pipeline; if 200 → we're DONE (fully local, zero new deps) |
| **2. Community shared device** | Get a `.wvd` from CDRM `remote.json` or OF-DL Discord bot → rerun Step 1 with it | ~30 min + Discord | Working downloader, license+decrypt local; device file rotates when revoked |
| **3. Real phone + KeyDive** | Any L3 phone (or real-device emulator image, e.g. Pixel API 29) → `keydive -kw -a` → new .wvd → Step 1 | one phone + ~1 h setup | Durable fully-local device; the community-endorsed reliable path |
| **4. Qiling DFA on local Chrome CDM** | Apply Neodyme's write-up to Playwright's WidevineCdm 4.10.3112.0 | days, research-grade | Fully local device with zero new hardware — the moonshot |

Dependency notes:
- Step 1: nothing new (venv already has pywidevine; config/sign already ours).
- Step 2: shared device = content headers/pssh transit a third-party server
  (CDRM) or nothing does if we use a .wvd file the bot hands over (fully local,
  device is just a file).
- Step 3: only irreducible manual step = playing one DRM test video on the phone.
- Step 4: all local; risk = Neodyme's environment-identity pitfalls.

## Open questions (for discussion)

- Does OF's LMS reject on CDM **version**, device build info, or cert trust?
  (Step 1 answers this — if our .wvd 200s, the wall was never as high as we thought.)
- CDRM `remote_cdm` endpoint: dead, or just SNI/TLS-fingerprint picky?
- Does the OF-DL Discord bot still hand out .wvd-equivalent keys (2 files) and are
  they currently OF-trusted? (Requires Discord membership — a user step.)
- Is `~/ofd/device_from_log/private_key.pem` the same key as the .wvd's (verify by
  comparing the RSA modulus)? If different, it's a second device worth testing.
