# 0004. Phased architecture and swappable data layer

- **Status:** Accepted
- **Date:** 2026-11-28
- **Phase:** 1–3

## Context
Phase 1 has no backend, but Phases 2 (API) and 3 (database) are planned. We want those to be additive,
not rewrites of the UI.

## Decision
1. **UI depends only on an interface.** `src/services/projects/types.ts` defines `Project`, `Profile`, and
   `ProjectsSource`. Components and `useProjects` never call `fetch` directly.
2. **Sources are swappable via env.** `src/services/projects/index.ts` picks `githubSource` or `apiSource`
   based on `VITE_DATA_SOURCE` (`github` default, `api` in Phase 2).
3. **nginx is the single entry point.** `frontend/nginx/default.conf` contains a commented `location /api/`
   block that will reverse-proxy to the `backend` service. Same origin → no CORS.
4. **Compose profiles reserve future services.** `backend` and `db` are added later under
   `profiles: ["backend"]` / `["db"]` so Phase 1 `docker compose up` is unaffected.

| Phase | Adds | Frontend change |
|-------|------|-----------------|
| 1 | nginx + ngrok, GitHub API in browser | — |
| 2 | `backend/` service (GitHub proxy w/ token + cache, `POST /api/contact`) | `VITE_DATA_SOURCE=api`, contact form component |
| 3 | `db` (Postgres), migrations, curation + messages in DB | none for projects; optional admin page |

## Alternatives considered
- Build the backend now as a stub — premature; adds a container with nothing to do.

## Consequences
- `apiSource.ts` already exists as a thin client so the Phase 2 contract (`GET /api/projects`, `GET /api/profile`)
  is documented in code.
- Backend language (Node/Express vs FastAPI) is deliberately **not** decided yet — new ADR at Phase 2 start.
