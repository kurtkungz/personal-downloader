# WORKING FLOW — OnlyFans DRM video download (local, end-to-end)

Updated: 2026-12-19. Supersedes the "blocked" state in HANDOFF.md / STATUS.md.
Status: **working** for DRM videos (Widevine/CENC) and plain videos, on any logged-in account,
with live progress in the on-page toast.

## 1. TL;DR

Browser click → helper resolves per-post DRM → per-media Widevine challenge built from the
MPD's own PSSH → license POSTed **in-page** with the session → Rust helper unwraps the content key
(wvkey + L3 `.wvd`) → helper downloads the DASH media (or single-file SegmentBase renditions),
ffmpeg decrypts + muxes → loopback URL → `chrome.downloads`.

No external decrypt server. Only local helper at `127.0.0.1:8798`.

## 2. Components

### Extension (`/Users/hermes/Projects/personal-downloader`)
- `src/swap-drm.js` (MAIN world content script, injected via manifest):
  - `signPath()` — OF signed API request (`static_param`, checksum trick); `GET /api2/v2/posts/<postId>?skip_users=all`.
  - `resolvePost(postId)` — DRM metadata lives at `media.files.drm` (fallback `media.drm`);
    signed DASH URL assembled from `files.drm.signature.dash` (`CloudFront-Policy`,
    `CloudFront-Signature`, `CloudFront-Key-Pair-Id`) against `files.drm.manifest.dash`.
    Non-DRM videos: picks **highest quality** plain URL — `files.full.url` (`_source.mp4`, scored 10000),
    `files.source` (12000), then `videoSources` numeric keys desc (1080 → 720 → 240), mp4 preferred over m3u8.
    Returns `{postId, mediaId, path, dashUrl, plainUrl, mediaJson, resolveErr}`.
  - Two-phase `pdCmd:'license'` handler:
    1. phase 1: resolve only → returns `resolved`.
    2. phase 2: receives `challengeB64` → POSTs license to
       `https://onlyfans.com/api2/v2/users/media/<mediaId>/drm/post/<postId>?type=widevine` **inside the page** (session safety).
- `src/content.js`:
  - Injects "⬇ Download" buttons. Labels are generic; every click resolves the post via API first
    (so DOM detection of photo vs video is irrelevant).
  - Flow: resolve → (plain: `plain-download`) or (DRM: `get-challenge` → license → `drm-download`).
  - Toast progress: polls `get-progress` every 1 s while helper works; reads
    `{phase, done, total, pct}` → shows `DRM: downloading video 43% (390/892 MB)` etc.
    Button label intentionally left unchanged ("only on toast is fine").
  - 90 s guard timer; toasts for errors/timeouts.
- `src/background.js`:
  - `get-challenge` → POST `127.0.0.1:8798/challenge {dashUrl}`.
  - `get-progress` → GET `127.0.0.1:8798/progress`.
  - `drm-download` → POST `/drm-download`, then `chrome.downloads.download(url, filename: of-<mediaId>.mp4)`.
  - `plain-download` → POST `/plain-download`, then `chrome.downloads.download`.

### Helper (`~/ofd/wvkey/src/bin/pdhelper.rs`, Rust, port 8798)
Thread-per-request server (critical — see lessons).
- `POST /challenge {dashUrl}`: GET signed MPD → find Widevine ContentProtection
  (`urn:uuid:edef8ba9-79d6-4ace-a3c8-27dcd51d21ed`) → read `<cenc:pssh>` text until next `<`
  (doverunner PSSH, content_id = media id) → `~/ofd/venv/bin/python ~/ofd/gen-real-challenge.py <pssh> <SCRATCH>/btn_challenge <kid>`
  → returns `{ok, kid, challengeB64, pssh_len}`.
- `POST /drm-download {licenseB64, challengeB64, dashUrl, ...}`:
  - `wvkey <L3 wvd> challenge license` unwraps content key.
  - MPD download:
    - `SegmentTemplate` MPDs: `pick_segments` (existing, picks max bandwidth).
    - `SegmentBase` MPDs (single file per rendition, OF current format): `pick_base_files` →
      picks **highest bandwidth** Representation in the video AdaptationSet (= `_source.mp4`),
      streams video + audio to `OUT_DIR/enc_<ts>_v.mp4`, `..._a.mp4`.
  - `ffmpeg -decryption_key <key> -i video [-decryption_key <key> -i audio] -c copy -movflags +faststart` → `OUT_DIR/button_<ts>.mp4`.
  - Deletes `enc_*` temp inputs after successful mux; final `button_*.mp4` is deleted by
    `GET /cleanup?name=...` once Chrome reports the download complete (background `downloads.onChanged`).
    Missing dashUrl is an explicit error (`no dashUrl (per-post DRM resolve failed)`), no fallback clip.
  - Progress phases: `preparing (license/key)` → `downloading video` → `downloading audio` → `decrypting` → `done`.
- `POST /plain-download {url, diag}`: streams whole file to temp with progress; sniffs `ftyp`
  → mp4 path just renames; otherwise ffmpeg URL path. Returns `{ok, url, bytes, kind}`.
- `GET /progress`: `{ok, phase, done, total, pct}` (lock-protected; ~2-3 ms latency).
- `GET /file/<name>`: serves output to `chrome.downloads`.

### Crypto pieces
- Device: `~/ofd/device/.../google_sdk_gphone64_arm64_18.0.0@340720000_cafa9bc2_28613_l3.wvd`.
- `~/ofd/gen-real-challenge.py <pssh_b64|-> <out_dir> [kid_hex]`: pywidevine 1.9.0 in `~/ofd/venv`; writes `challenge.bin`/`challenge.b64`.
- `~/ofd/wvkey/target/release/wvkey`: SignedMessage/protobuf + RSA-OAEP(SHA-1) + AES-CMAC; prints SIGNING (type 1) and CONTENT (type 2, kid=.., key=..).

### Env
- `ffmpeg` `/opt/homebrew/bin/ffmpeg` (no mp4decrypt/shaka needed).
- pdhelper runs from `~/ofd`: `cd ~/ofd && (./wvkey/target/release/pdhelper >> ~/ofd/pdhelper.log 2>&1 &)`.
- Rebuild: `cd ~/ofd/wvkey && cargo build --release --bin pdhelper`.
- Log: `~/ofd/pdhelper.log` (contains NUL bytes → use `grep -a`).
- Extension build: `npm run build` in project root. Reload extension + tab to pick changes
  (content.js console tag e.g. `toast-only-progress` confirms which build loaded).
- Scratch evidence: `~/.hermes/cache/scratch/{btn_cur.mpd,btn_challenge.bin,btn_license.bin}`.
- Output dir: `~/ofd/out/` (temporary staging only — `button_<ts>.mp4` removed after Chrome saves to Downloads).

## 3. Verified evidence (2026-12-19)

- Test post `2961912463` / media `4869676638`: MPD `https://cdn2.onlyfans.com/dash/files/c/c5/c592cdce792d49febda36318003a77cf/0ijymwjeij5l1xbvl3vh0.mpd`.
  - Widevine PSSH (doverunner, content_id 4869676638): `AAAAUHBzc2gAAAAA7e+LqXnWSs6jyCfc1R0h7QAAADAIARIQb4SDbiWVK8k9o+63n0DLKRoKZG92ZXJ1bm5lciIKNDg2OTY3NjYzOCoCSEQ=`
  - KID `6f84836e25952bc93da3eeb79f40cb29` → content key `dc1dd40f0739a5f551653b195dcc088b`.
  - Challenge 2824 B → license 760 B → wvkey `signature_ok=true`.
  - Renders: `_source.mp4` 1920×1080 8.5 Mbps; `_720p.mp4`; `_240p.mp4`; `_audio.mp4`.
  - Result: 2,191,298,764 B, 2014.293 s, h264 1920×1080 + aac.
- Second account: video was **not DRM** → went plain path; earlier picked 240p from
  `videoSources` first-key; fixed by scoring `files.full`/`source` first, then numeric keys desc.
- Progress verified live: `downloading video 2% → 72%` over 10 s, `/progress` latency 2-3 ms,
  including while a 929 MB rendition was streaming (thread-per-request).
- User confirmed: DRM account HD, other account source quality, toast progress all working.

## 4. Lessons learned

1. **Widevine is not a wall — it's the right PSSH.** License errors (`{"error":{"code":0,"message":"Getting license error"}}`)
   come from building a challenge for the wrong media / wrong system. Always read the
   **Widevine** ContentProtection (`edef8ba9-…`) `<cenc:pssh>` from this media's own signed
   MPD; ignore PlayReady (`9a04f079-…` + `<mspr:pro>`) and never synthesize a KID-only PSSH.
2. **Signed URLs must be the full policy** from `files.drm.signature.dash`; abbreviated CloudFront
   query gives `403 MissingKey`.
3. **DRM metadata lives at `media.files.drm`**, not `videoSources` (older videos/cached JSON misled).
4. **OF MPDs can be SegmentBase (BaseURL + `indexRange`/`Initialization range`)**, single file per
   rendition — no `<SegmentTemplate>`. Support both paths; for SegmentBase fetch the whole
   video BaseURL + audio BaseURL and let ffmpeg decrypt/mux.
5. **Resolution = highest `bandwidth` Representation / `files.full` (`_source.mp4`), never the
   first listed.** MPD order and `videoSources` object key order are not quality-sorted.
6. **Non-DRM videos exist on other accounts** — DOM detection (`_frame_0.jpg`) is unreliable;
   resolve via API first and branch there. The plain path must also prefer original-size files.
7. **The helper must be multi-threaded** (thread per request) or `/progress` queues behind a
   long `/drm-download` and the UI never updates.
8. **Progress must be wired into both DRM and plain paths** (the second account used plain).
9. **Do license exchanges in-page** (never replay session cookies server-side; stale `sign` logs the user out).
10. **Clean up `enc_*` temp files** after mux — otherwise each download leaves ~2 GB behind.
11. **Diagnostics in the log, not user clicks**: `pdhelper.log` carries `req` (full dashUrl,
    mediaId, postId), `pssh_len`, `picked video bandwidth`, `src` info; use `grep -a`.
12. **Don't trust the old DOM/type assumptions or old code** — the blocked-state docs (HANDOFF/STATUS)
    predated the working flow; verify by calling the helper endpoints directly with saved
    `btn_challenge.bin` / `btn_license.bin` before asking the user to click again.
13. **macOS TemporaryItems screenshots vanish** — if a screenshot is needed later, copy it into scratch first.

## 5. Remaining / not done (minor)

- Console noise: `Uncaught TypeError: Cannot read properties of undefined (reading 'sendMessage')`
  at `chunk-vendors-*.js` — cosmetic (stale extension context after reload).
- Download filename is still `of-<mediaId>.mp4` (not post title / resolution).
- Untested: posts with multiple videos/albums, photo-only posts on other accounts, DRM videos
  served as HLS-only (`files.drm.manifest.hls`), DRM MPDs using SegmentTemplate.
- Button label stays "⬇ Download" during progress (by choice: toast-only progress).
