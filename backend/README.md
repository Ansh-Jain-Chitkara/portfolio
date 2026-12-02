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
| GET | `/api/projects` → `Project[]` (shape: `frontend/src/services/projects/types.ts`), fetched with `GITHUB_TOKEN`, curated, cached | ✅ P2-03 |
| GET | `/api/profile` → `Profile` | ✅ P2-03 |
| POST | `/api/contact` `{name, email, message, website?}` → `202 {ok}` · `400 {error, fields}` · `429` · `502` — Gmail SMTP notification, 5/15 min/IP, honeypot (decisions/0009) | ✅ P2-04 |

Unknown `/api/*` routes return JSON `404 { error }`; errors return JSON `{ error }` (500s are logged, message hidden).

## Environment
| Variable | Default | Purpose |
|----------|---------|---------|
| `PORT` | `3000` | Listen port |
| `GITHUB_TOKEN` | — | Optional. Fine-grained PAT with **no permissions** (public data only) → 5,000 req/h instead of 60. In Codespaces the built-in `GITHUB_TOKEN` works. |
| `SMTP_USER` / `SMTP_PASS` | — | Gmail address + app password. Unset → contact messages are only logged. |
| `CONTACT_TO` | `SMTP_USER` | Notification recipient. |
| `SMTP_HOST` / `SMTP_PORT` | `smtp.gmail.com` / `465` | Override for another SMTP provider. |
| `CONTACT_RATE_LIMIT` | `5` | Contact posts per IP per 15 min. |
| `GITHUB_CACHE_TTL_SECONDS` | `600` | Server-side cache TTL for GitHub data. On upstream failure the stale value is served; with no cache → `502`. |

## Layout
- `src/app.ts` — builds the Express app (no `listen`, so it is testable).
- `src/server.ts` — reads `PORT` (default 3000), listens, shuts down gracefully on SIGTERM.
- `src/github.ts` — GitHub fetch (token, timeout) + cached `getProjects`/`getProfile`.
- `src/cache.ts` — in-memory TTL cache with in-flight de-duplication and stale-on-error.
- `src/contact.ts` — `/api/contact` router: rate limit, honeypot, validation. `src/mailer.ts` — Nodemailer/Gmail.
- Mapping + curation come from `frontend/src/services/projects/github.ts` (shared with the browser source).
- Shared contract/curation is imported from `../frontend/src/...` — keep those files browser-API-free.

## Wiring (P2-05, decisions/0010)
- `docker-compose.yml` runs `backend` always (internal port 3000, `TRUST_PROXY_HOPS=2` for ngrok → nginx).
- nginx proxies `location ^~ /api/` → `http://backend:3000`.
- The frontend is built with `VITE_DATA_SOURCE=api` (compose default), which also enables the contact form.
- Local dev without Docker: `npm run dev` here + `VITE_DATA_SOURCE=api npm run dev` in `frontend/` (Vite proxies `/api`).
