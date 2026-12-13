# 🤠 Palmy Cowboy Video

Cowboy video website by **Palmy Flask Studio** — video player, vertical Shorts, and synced timed lyrics.

**Live (after upload):** https://iimel3952-sketch.github.io/Palmy-Cowboy-Video/
**Repo:** https://github.com/iimel3952-sketch/Palmy-Cowboy-Video

## Pages
- `index.html` — home, featured player, search, add-your-own-video (MP4 or YouTube link)
- `page/watch.html` — full player: speed, picture-in-picture, like, watch-later, up-next, synced lyrics (tap a line to seek)
- `page/shorts.html` — vertical Shorts feed, swipe/scroll, auto-play in view
- `page/lyrics.html` — timed-lyrics editor, format `[0:05] lyric line`, saved per video
- `page/about.html` — YouTube / Threads / Palmy Cowboy links

## Folders
```
page/     watch, shorts, lyrics, about
css/      style.css (dark galaxy + western gold)
js/       app.js, data.js
data/     videos.json, shorts.json, lyrics.json
assets/   videos/ (real MP4s), img/ (posters)
backend/  server.js — no-dependency Node API + static server
docs/     notes
test/     site.test.js
.github/workflows/pages.yml — GitHub Pages deploy
```

## Run
- Static: open `index.html`, or any static host / GitHub Pages.
- Backend: `node backend/server.js` → http://localhost:8080 (`/api/videos`, `/api/shorts`, `/api/lyrics`, `/api/views`, `/api/health`)
- Test: `npm test`

## Add videos / lyrics
Add entries to `data/videos.json` + `js/data.js`, drop MP4s in `assets/videos/`, posters in `assets/img/`.
Timed lyrics live in `data/lyrics.json` or edit them live on the Lyrics page.

Upload steps: see `GITHUB-UPLOAD.md`.

© Palmy Flask LLC. All rights reserved.
