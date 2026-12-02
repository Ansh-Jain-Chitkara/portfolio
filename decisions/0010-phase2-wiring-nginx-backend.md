# 0010. Phase 2 wiring: nginx → backend, api mode by default

- **Status:** Accepted
- **Date:** 2026-12-02
- **Phase:** 2

## Context
P2-05/P2-06 connect the backend (0008, 0009) to the running stack. The Phase 1 placeholders (commented compose
service under a profile, commented nginx block) had three latent problems found during wiring.

## Decision
- **Backend is always on** in compose (no profile). nginx resolves `backend` at startup and would crash if it were
  missing, so `web` `depends_on: backend (service_healthy)`. Backend is `expose`d only (not published).
- **nginx `location ^~ /api/`** — `^~` is required: regex locations otherwise win over prefixes, so the
  file-extension rule would swallow paths like `/api/x.json`. Full path passed through (`proxy_pass http://backend:3000`).
- **No `no-cache` on `/api/`** — the server-level `Cache-Control` map returns `""` for `/api/` (nginx skips empty
  headers) so the backend's own `Cache-Control` isn't duplicated.
- **`TRUST_PROXY_HOPS=2`** — the chain is ngrok → nginx → backend; with 1 hop every visitor would appear as the
  ngrok container and share one rate-limit bucket. Default in code stays 1 (nginx-only setups).
- **`VITE_DATA_SOURCE` defaults to `api`** in compose. The contact form renders only in api mode
  (`contactFormEnabled`); github mode still builds a fully static Phase 1 site (form code tree-shaken out).
- **GitHub token in compose:** `PORTFOLIO_GITHUB_TOKEN` if set, else `GITHUB_TOKEN` (Codespaces provides one
  automatically; secret names can't start with `GITHUB_`), else unauthenticated.
- Vite dev server proxies `/api` → `localhost:3000`.

## Alternatives considered
- Keep backend behind a compose profile — breaks nginx startup whenever the profile is off.
- nginx `resolver` + variable `proxy_pass` to tolerate a missing backend — more config for no real benefit now.

## Consequences
- `docker compose up` now builds three images; first build is slower.
- Direct hits on `localhost:8080` (no ngrok) have one fewer hop, so a client could spoof `X-Forwarded-For` there —
  acceptable since that port isn't public.
- Merging `phase2-backend` → `main` switches the live site to api mode.
