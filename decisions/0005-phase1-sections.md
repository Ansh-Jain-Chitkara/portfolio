# 0005. Phase 1 sections

- **Status:** Accepted
- **Date:** 2026-11-28
- **Phase:** 1

## Context
Owner asked for a recommendation on which sections to include.

## Decision
Single page with anchored sections and a sticky nav:
1. **Hero / About** — name, title, short bio, avatar (from GitHub profile, overridable in `site.ts`).
2. **Projects** — repo cards: name, description, language, stars, topics, repo + live links.
3. **Skills** — grouped chips, edited in `src/config/site.ts`.
4. **Contact / Resume** — email, GitHub, LinkedIn links, and `public/resume.pdf` download.
   A real contact form is deferred to Phase 2 (needs a backend endpoint) and Phase 3 (persist messages).

## Consequences
- All personal text lives in `src/config/site.ts` — placeholders marked `TODO` must be filled by the owner (task P1-13).
- Hash-anchor navigation means no client router is needed in Phase 1; nginx still has SPA fallback for future routes.
