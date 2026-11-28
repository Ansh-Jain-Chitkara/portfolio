# Portfolio — Ansh Jain

Personal portfolio that showcases projects pulled live from GitHub
([Ansh-Jain-Chitkara](https://github.com/Ansh-Jain-Chitkara)). React + Vite, served by nginx in Docker,
exposed publicly with ngrok.

- Progress: [`tasks.md`](tasks.md)
- Why things are the way they are: [`decisions/`](decisions/README.md)

## Prerequisites
- Node.js 20+ (for local development)
- Docker Desktop (for the container stack)
- An ngrok account + authtoken

## Local development
```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
```

## Run with Docker + ngrok
```bash
cp .env.example .env          # then set NGROK_AUTHTOKEN (and optionally NGROK_DOMAIN)
docker compose up -d --build
```
- Site: http://localhost:8080
- ngrok inspector (public URL): http://localhost:4040
- Logs: `docker compose logs -f ngrok`
- Stop: `docker compose down`

## Run in GitHub Codespaces (no local Docker needed)
1. Add a Codespaces secret `NGROK_AUTHTOKEN` (optionally `NGROK_DOMAIN`) at
   https://github.com/settings/codespaces and grant it access to this repo.
2. On the repo page: **Code → Codespaces → Create codespace on main**.
3. In the Codespace terminal: `docker compose up -d --build`
4. Public URL: `docker compose logs ngrok` or open the forwarded port 4040 → it shows the `https://…ngrok…` URL.
   Port 8080 is also forwarded on a `*.app.github.dev` URL.

The Codespace (and the tunnel) stops when idle — see `decisions/0006`.

## Customize
- Personal info, socials, skills: `frontend/src/config/site.ts`
- Which repos show and how: `frontend/src/config/projects.ts` (`pinned`, `hidden`, `overrides`)
- Resume: put `resume.pdf` in `frontend/public/` and set `resumeUrl: '/resume.pdf'`

Rebuild the image after changes: `docker compose up -d --build`.

## Phases
| Phase | Scope | Status |
|-------|-------|--------|
| 1 | Static site, GitHub API in browser, nginx + ngrok | Code complete — pending verification |
| 2 | Backend API (`/api`), GitHub proxy with token, contact form | Planned |
| 3 | Postgres: messages, curation, analytics | Planned |

## Layout
```
frontend/   React app, Dockerfile, nginx config
backend/    Phase 2 placeholder
decisions/  ADRs
tasks.md    task tracker
```
