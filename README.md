# MathLab Unified Repository

A single, unobfuscated, Prettier-formatted repository containing the frontend, service worker, local assets, and a zero-dependency Node.js server.

## Quick Start

```bash
npm start
```

The server listens on `http://localhost:8080` (or `process.env.PORT` on platforms like Railway).

## How It Works (Folder & File Map)

- `server.js` & `package.json` — Zero-dependency Node.js static server with `.wasm`, `.mjs`, and `Service-Worker-Allowed: /` headers.
- `index.html` — Entry page that sets `window.assetsBase = location.origin + "/stuff/"` and loads `/stuff/loader.js`.
- `sw.js` — Root service worker that imports `/stuff/sw.js` locally.
- `stuff/loader.js` — Bootstraps the app UI, fetches `stuff/main.html`, and loads `stuff/main.js`.
- `stuff/main.html` & `stuff/main.js` — Main application interface, game/media viewers, and settings.
- `stuff/ugs.json` & `stuff/ckv.json` — Game and media catalogs.
- `stuff/sw.js` & `stuff/sj/` — Proxy service worker and Scramjet (`jet.*` + `jet.wasm`) runtime.
- `stuff/opmBlox/` — Roblox-style web engine (`engine.html`, `engine.js`, `extension.js`).
- `stuff/curl/` — `curl` transport module (`index.mjs`).
- `stuff/congenialBassoon/` — Local copy of `HTA.gate.js`, `PON.gate.js`, and `ubiquitousOctoEnigma.js`.
- `stuff/vendor/hls.min.js` — Local copy of `hls.js` for video playback.

> Note: External game URLs listed in `ugs.json`/`ckv.json` and any external Wisp/proxy relay servers are third-party destinations outside this repository.
