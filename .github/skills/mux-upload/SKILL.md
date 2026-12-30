---
name: mux-upload
description: "Use when the user asks to upload a video to Mux (\"subir a mux\") and register it in the TOXI catalog (api/playlist.mjs = 'content') and/or in a page's specials/episodes (e.g. otro-dia-en-la-red.html)."
---

# Upload a video to Mux and register it

Credentials live in `C:\Users\JM\Desktop\FELIZ AÑO TOXI\mux.env` (`MUX_TOKEN_ID`, `MUX_TOKEN_SECRET`). Never print them.

## 1. Upload (one command)

```powershell
node "C:\Users\JM\Desktop\MUNDO TOXI\.github\skills\mux-upload\mux-upload.mjs" "<video path>" "<title>"
```

Run it with `mode: async` (a 1 GB file takes ~5-10 min plus encoding) and read the output once it finishes. It prints a single JSON line: `{ "assetId", "playbackId", "duration" }`. Do not re-implement the upload by hand; the script already handles the direct upload (UTF-8 body for accents), the PUT, and polling until the asset is `ready`.

## 2. Register in "content"

"Content" (content.html) reads `src/content.js` (`CONTENT_SOURCE`); the TV API reads `api/playlist.mjs` (`PLAYLIST_SOURCE`). Add the same line to BOTH files (after the last entry of the same collection), using `playbackId` as `id`:

```js
{ id: '<playbackId>', duration: <duration>, title: '<title>', slug: '', type: 'documental', year: 2026, onTV: true, release: '<ISO now>', collections: ['<collection>'] },
```

- `type`: `narrativo` (episodes), `documental` (BTS/best-of/specials), `promocional`, `musical`, `vivo`, `evento`.
- Series "Otro día en la red" uses collection `otro-dia-en-la-red`; EDLP theatre/drama uses `edlp-drama` (+ `toxi-teatro`). Episodes are named `<Título> — Otro día en la red 2xNN`; extras are not episodes and carry no number.
- New collection slugs need a display name in `COLLECTION_LABEL` in `content.html` (otherwise it shows the slug with dashes replaced by spaces).
- Mux titles may differ from the catalog title; list recent assets with `GET /video/v1/assets?limit=N` to find the playback ID/duration when the user says they already uploaded.
- `content-ids.txt` and `mux-playback-ids.txt` are stale snapshots; don't update them.

## 3. Register in a page's specials (when requested)

In `otro-dia-en-la-red.html`, append to the `SPECIALS` array: `{ id: '<playbackId>', title, desc }`.

## 4. Verify

```powershell
cd "C:\Users\JM\Desktop\MUNDO TOXI"; node -e "import('./api/playlist.mjs').then(m=>console.log(m.PLAYLIST.find(x=>x.id==='<playbackId>')))"
```

`src/content.js` is ESM under a non-module package: copy it to `%TEMP%\x.mjs` and import that to check it loads.

Deploying is separate; mention that the changed files must be deployed.
