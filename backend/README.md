# backend/ — Phase 2 API

Node 20 + Express 5 + TypeScript (see `../decisions/0008-backend-stack-node-express-ts.md`).
Served behind nginx at `/api/*` (see `../decisions/0004-phased-architecture-and-data-layer.md`).

## Commands (from `backend/`)
- Dev (auto-reload): `npm install && npm run dev` → http://localhost:3000/api/health
- Type-check + bundle: `npm run build` → `dist/server.js`; run it with `npm start`
- Docker (context is the **repo root**): `docker build -f backend/Dockerfile -t portfolio-backend .`

## Endpoints
| Method | Path | Status |
|--------|------|--------|
| GET | `/api/health` → `{ status: "ok", uptimeSeconds }` | ✅ P2-02 |
| GET | `/api/projects` → `Project[]` (shape: `frontend/src/services/projects/types.ts`), fetched with `GITHUB_TOKEN`, curated, cached | P2-03 |
| GET | `/api/profile` → `Profile` | P2-03 |
| POST | `/api/contact` → validated + rate-limited, email notification (persisted in Phase 3) | P2-04 |

Unknown `/api/*` routes return JSON `404 { error }`; errors return JSON `{ error }` (500s are logged, message hidden).

## Layout
- `src/app.ts` — builds the Express app (no `listen`, so it is testable).
- `src/server.ts` — reads `PORT` (default 3000), listens, shuts down gracefully on SIGTERM.
- Shared contract/curation is imported from `../frontend/src/...` — keep those files browser-API-free.

## Wiring it in (P2-05)
1. Uncomment `backend` in `docker-compose.yml` (build context `.`, `dockerfile: backend/Dockerfile`).
2. Uncomment the `/api/` block in `frontend/nginx/default.conf`.
3. Rebuild the frontend with `VITE_DATA_SOURCE=api`.
