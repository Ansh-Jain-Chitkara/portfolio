# backend/ — Phase 2 (not started)

Placeholder. Nothing here runs yet. See `../decisions/0004-phased-architecture-and-data-layer.md`.

## Planned scope
- **Stack:** to be decided (Node/Express or FastAPI) and recorded as a new ADR when Phase 2 starts.
- `GET /api/projects` → `Project[]` (shape: `frontend/src/services/projects/types.ts`), fetched from GitHub with
  `GITHUB_TOKEN`, curated, cached server-side.
- `GET /api/profile` → `Profile`.
- `POST /api/contact` → validates + rate-limits contact form submissions (email notify in Phase 2, persisted in Phase 3).
- `GET /api/health`.

## Wiring it in
1. Add `backend/Dockerfile`, listening on port 3000.
2. Uncomment `backend` in `docker-compose.yml` and the `/api/` block in `frontend/nginx/default.conf`.
3. Rebuild the frontend with `VITE_DATA_SOURCE=api`.
