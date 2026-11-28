# 0003. ngrok runs as a docker-compose service

- **Status:** Accepted
- **Date:** 2026-11-28
- **Phase:** 1

## Context
The site must be reachable publicly via ngrok while nginx serves it from a container.

## Decision
`docker-compose.yml` defines two services:
- `web` — the nginx image built from `frontend/Dockerfile`, published on `localhost:8080`.
- `ngrok` — official `ngrok/ngrok` image, running `http web:80`, auth via `NGROK_AUTHTOKEN` from `.env`.
  The ngrok inspector/API is published on `localhost:4040` to read the public URL.
  An optional `NGROK_DOMAIN` (free static domain from the ngrok dashboard) gives a stable URL.

## Alternatives considered
- **ngrok on the host** (`ngrok http 8080`) — works, but is a second manual step and not reproducible.

## Consequences
- One command (`docker compose up -d --build`) brings up the whole stack.
- `.env` holds a secret → it is git-ignored; `.env.example` documents the variables.
- In Phase 2 ngrok keeps pointing at `web` (nginx), which reverse-proxies `/api` to the backend — so the tunnel config never changes.
