import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync, existsSync } from 'node:fs';

// Inline the device license challenge at build time so dist/swap-drm.js is a single
// self-contained classic script (a <script src> from chrome-extension:// can't resolve
// a runtime ES-module import, and OnlyFans's CSP blocks inline scripts).
function readB64(p) {
  try {
    if (existsSync(p)) return readFileSync(p, 'utf8').trim();
  } catch (e) {}
  return '';
}
const CHALLENGE_B64 = readB64('tools/auth-inbox/my-real-challenge.b64');
// The app's own 3932-byte challenge, captured from the 200 license response
// (HAR entry 17). Used only as a diagnostic probe body.
const APP_CHALLENGE_B64 = readB64('tools/auth-inbox/app-challenge.b64');

export default defineConfig({
  plugins: [react()],
  define: {
    // Unique bare identifier, textually replaced by vite with the quoted b64 string.
    '__PD_CHALLENGE_B64__': JSON.stringify(CHALLENGE_B64),
    '__PD_APP_CHALLENGE_B64__': JSON.stringify(APP_CHALLENGE_B64),
  },
  build: {
    outDir: 'dist',
    lib: {
      entry: {
        popup: 'src/popup.jsx',
        options: 'src/options.jsx',
        background: 'src/background.js',
        content: 'src/content.js',
        injector: 'src/injector.js',
        'swap-drm': 'src/swap-drm.js',
        drm: 'src/drm.js',
      },
      formats: ['es'],
    },
    rollupOptions: {
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
      },
    },
  },
});
