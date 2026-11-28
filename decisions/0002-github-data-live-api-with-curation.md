# 0002. GitHub data: live API with curation config

- **Status:** Accepted
- **Date:** 2026-11-28
- **Phase:** 1

## Context
Projects should reflect the real GitHub account (`Ansh-Jain-Chitkara`) without manual upkeep,
but the owner also wants control over which repos appear and how they are described. There is no backend in Phase 1.

## Decision
- The browser calls the public GitHub REST API: `GET /users/{user}/repos?per_page=100&sort=updated`
  and `GET /users/{user}` (for avatar/bio).
- Forks and archived repos are excluded by default.
- `src/config/projects.ts` provides curation: `pinned` (order first), `hidden`, and per-repo `overrides`
  (title, description, image, liveUrl, tags).
- Sort order: pinned (in config order) → stars desc → last updated desc.
- Responses are cached in `localStorage` for 1 hour. If the API fails (e.g. 60 req/hr unauthenticated
  rate limit), the last cached copy is used even if stale; if there is no cache, an error state with a link to GitHub is shown.

## Alternatives considered
- **Build-time fetch** — no rate limit, but data is stale until rebuild.
- **Manual list only** — full control, but drifts from the real account.

## Consequences
- No token is ever shipped to the browser (unauthenticated calls only).
- Rate limit is per visitor IP, so it is rarely hit in practice; cache softens it further.
- Phase 2 moves this fetch server-side with a token + cache (see 0004); the curation config moves to the DB in Phase 3.
