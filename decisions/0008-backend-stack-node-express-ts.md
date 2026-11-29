# 0008. Backend stack: Node 20 + Express 5 + TypeScript

- **Status:** Accepted
- **Date:** 2026-11-29
- **Phase:** 2

## Context
Phase 2 adds a backend behind nginx (`/api/*`, see 0004) that must return the exact `Project`/`Profile` shapes
the frontend already uses, apply the same curation (pinned/hidden/overrides, sort order), and accept contact-form
posts. 0004 deferred the language choice to Phase 2.

## Decision
- **Node 20 + Express 5 + TypeScript**, ESM. Express 5 forwards rejected promises from async handlers to the error
  middleware, so no async wrapper is needed.
- **Reuse, don't copy, the frontend contract.** The backend imports `frontend/src/services/projects/types.ts`,
  `curate.ts` and `frontend/src/config/projects.ts` directly (they are framework-free TS). One definition of the
  contract and curation rules → nothing to keep in sync.
- **Tooling:** `tsx watch` for dev; `tsc --noEmit` for type-checking; **esbuild** bundles `src/` (plus the
  imported frontend files) into `dist/server.js`, keeping npm packages external.
- **Docker:** multi-stage `backend/Dockerfile` (`node:20-alpine` build → `node:20-alpine` runtime with
  production deps only, non-root `node` user, `HEALTHCHECK` on `/api/health`). The **build context is the repo
  root** (so the frontend files are reachable); a root `.dockerignore` keeps `node_modules`, `dist`, `.git` and
  `.env` out of the context. Listens on port 3000.
- `app.set('trust proxy', 1)` — nginx is the only hop, so `req.ip` is the real client (needed for rate limiting).

## Alternatives considered
- **Fastify** — built-in schema validation and faster, but less familiar; performance is irrelevant at this scale.
- **FastAPI (Python)** — great validation/docs, but the types and curation would be rewritten in Python and drift.
- **A separate `shared/` package** — cleaner boundary, but means moving frontend files and adding workspace
  tooling. Revisit if the shared surface grows beyond a few files.

## Consequences
- Files imported from `frontend/` must stay free of browser/Vite-only APIs (`window`, `import.meta.env`,
  `localStorage`). `githubSource.ts` and `cache.ts` are browser-only and are **not** imported.
- Changing `config/projects.ts` requires rebuilding the backend image too (until Phase 3 moves curation to the DB).
- The backend image is built from the repo root: `docker build -f backend/Dockerfile .`
