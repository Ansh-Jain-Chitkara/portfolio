# 0006. Run the container stack in GitHub Codespaces

- **Status:** Accepted
- **Date:** 2026-11-28
- **Phase:** 1

## Context
The owner's Windows laptop has no admin rights, and group policy blocks all WSL2/Hyper-V VMs
(`HCS/ERROR_LOGON_TYPE_NOT_GRANTED`). Docker Desktop cannot be installed and Podman's machine cannot start,
so Linux containers cannot run locally.

## Decision
Run `docker compose` inside GitHub Codespaces, configured by `.devcontainer/devcontainer.json`
(Ubuntu 24.04 + docker-in-docker + Node 20). `NGROK_AUTHTOKEN`/`NGROK_DOMAIN` are provided as
Codespaces secrets, which compose reads from the environment when no `.env` file exists.
The Dockerfile and `docker-compose.yml` are unchanged — the same stack runs on any Docker host later.

## Alternatives considered
- **Cloud VM** — always-on, but needs provisioning/cost; good next step if 24/7 uptime is needed.
- **Play with Docker** — 4-hour sessions only.
- **Portable QEMU locally** — very slow and sidesteps IT controls.
- **Ask IT to unblock WSL2** — still worth doing; would allow local Podman with no code changes.

## Consequences
- Codespaces stop after ~30 min idle (configurable up to 4 h), which also stops the ngrok tunnel —
  the public URL is for demos, not 24/7 hosting.
- The project must live in a GitHub repo.
- Codespaces also forwards port 8080 on its own `*.app.github.dev` URL, usable as a fallback to ngrok.
