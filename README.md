# Personal Media Downloader

A browser extension for downloading media from OnlyFans, Fansly, and JustForFans.
Reverse-engineered and replicated from StreamFork v3.9.0.

## Architecture

Based on REA reverse engineering analysis of StreamFork:

- **Manifest v3** Chrome extension
- **Vite + React + MUI** build system
- **Background service worker** manages download queue
- **Content scripts** inject into target pages, detect media
- **Auth injector** hooks XMLHttpRequest/fetch/WebSocket to capture platform sessions
- **Streamsaver.js** for efficient streaming downloads
- **Web Crypto API** for AES-DRM decryption (Privacy.com.br videos)

## Building

```bash
npm install
npm run build
```

## Installing (Chrome)

1. Open `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select the `/Users/hermes/Projects/personal-downloader` directory

## Features

- Download photos and videos from OnlyFans, Fansly, JustForFans
- Platform-specific media detection
- DRM-protected video decryption (Privacy.com.br)
- Auth token capture via browser API hooks
- Batch download all media on a page
- Settings for download preferences

## Usage

1. Navigate to a page with media (OnlyFans, Fansly, JustForFans)
2. Extension automatically injects auth capture and detects media
3. Click the extension icon to see detected media items
4. Download individual items or all at once

## How It Works

### Auth Flow
The extension injects a script that hooks XMLHttpRequest, fetch, and WebSocket calls to capture platform auth tokens. Auth state syncs periodically (every 5 seconds).

### Download Flow
1. User clicks download in the popup or injected button
2. Content script sends request to background service worker
3. Service worker fetches media with proper auth headers
4. For DRM content: decrypts using AES-CBC via Web Crypto API
5. Triggers download via chrome.downloads API

### DRM Decryption
For Privacy.com.br videos, the extension:
1. Fetches encrypted video and audio streams
2. Retrieves AES decryption key
3. Decrypts using AES-CBC
4. Muxes video and audio tracks
5. Downloads the decrypted file

## External Services Used

- Streamsaver.js (download stream API)
- Web Crypto API (AES decryption)
- Chrome Extension APIs (downloads, storage, messaging)
