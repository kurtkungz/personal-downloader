# Personal Media Downloader

Chrome MV3 extension for downloading OnlyFans videos (DRM + plain) to local disk, with the
decryption done by a local Rust helper (`pdhelper`). No external decrypt server; session
cookies stay in the browser.

## Components

- `src/swap-drm.js` (MAIN world): signs OnlyFans API requests with the live dynamic rules,
  resolves a clicked post (`files.drm` → signed DASH URL, or `files.full.url` for plain video),
  and performs the Widevine license POST in-page.
- `src/content.js` (ISOLATED world): injects per-post download buttons, publishes the signing
  config into the DOM, and shows progress/errors in a toast.
- `src/background.js`: bridges content ↔ helper (`127.0.0.1:8798`), saves helper output with
  `chrome.downloads`, and deletes the helper staging file once Chrome finishes.
- `pdhelper` (local Rust helper, `~/ofd/wvkey`): `/challenge` (PSSH from MPD),
  `/drm-download` (key unwrap + SegmentBase download + ffmpeg mux), `/plain-download`,
  `/progress`, `/cleanup`, `/file/<name>`, `/ping`.

## Build

```bash
npm install
npm run build
```

Load the project directory as an unpacked extension in `chrome://extensions/`.

Start the helper on demand:

```bash
cd ~/ofd && (./wvkey/target/release/pdhelper >> ~/ofd/pdhelper.log 2>&1 &)
```

Full working flow, verified evidence, and lessons learned: `docs/WORKING-FLOW.md`.
