# 0001. Frontend stack: React + Vite + TypeScript

- **Status:** Accepted
- **Date:** 2026-11-28
- **Phase:** 1

## Context
The portfolio starts as a static site but must grow a backend (Phase 2) and database (Phase 3).
We want component reuse, typed data contracts, and a fast build that outputs plain static files nginx can serve.

## Decision
React 18 + Vite 5 + TypeScript, built in a multi-stage Docker image (`node:20-alpine` → `nginx:1.27-alpine`).
Plain CSS with custom properties (light/dark) instead of a CSS framework, to keep dependencies minimal.

## Alternatives considered
- **Plain HTML/CSS/JS** — simplest, but data-fetching/state logic gets messy once an API is added.
- **Next.js static export** — heavier tooling; SSR is not needed, nginx is already the server.
- **Tailwind** — nice, but adds build config; plain CSS is enough for a single-page portfolio.

## Consequences
- Output is static (`dist/`), so nginx stays the only runtime in Phase 1.
- `VITE_*` env vars are baked in at **build time** — changing them requires rebuilding the image.
- No `package-lock.json` is committed yet (Node was not available when scaffolding); generate one with
  `npm install` and switch the Dockerfile to `npm ci` afterwards (task P1-14).
