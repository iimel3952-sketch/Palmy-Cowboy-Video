# Backend

No-dependency Node server: `node backend/server.js` (PORT env, default 8080).

- `GET /api/health`
- `GET /api/videos` · `GET /api/shorts` · `GET /api/lyrics` (from `data/`)
- `GET /api/views` · `POST /api/views {"id":"..."}`
- Serves the static site too. GitHub Pages uses the static site only; run this backend on any Node host for live view counts.
