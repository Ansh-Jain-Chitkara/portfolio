# Tasks

Single source of truth for progress. Update the checkbox + status when a task changes.
Decisions behind tasks live in [`decisions/`](decisions/README.md).

Legend: `[x]` done · `[ ]` todo · `[~]` in progress · 👤 needs the owner (Ansh)

_Last updated: 2026-12-02_

---

## Phase 1 — Static frontend + Docker + nginx + ngrok

| ID | | Task | ADR |
|----|---|------|-----|
| P1-01 | [x] | Create `tasks.md` and `decisions/` (ADR index + template) | — |
| P1-02 | [x] | Record ADRs 0001–0005 (stack, GitHub data, ngrok, phasing, sections) | 0001–0005 |
| P1-03 | [x] | Scaffold React + Vite + TS app in `frontend/` | 0001 |
| P1-04 | [x] | Data layer: `Project`/`Profile` types, `githubSource`, `apiSource` stub, env switch | 0004 |
| P1-05 | [x] | Curation config (pinned / hidden / overrides) + sorting | 0002 |
| P1-06 | [x] | localStorage cache (1 h TTL, stale fallback on API failure) | 0002 |
| P1-07 | [x] | Sections: Nav, Hero/About, Projects grid, Skills, Contact/Resume, Footer | 0005 |
| P1-08 | [x] | Styling: responsive, light/dark, reduced-motion | 0001 |
| P1-09 | [x] | Multi-stage `frontend/Dockerfile` (node build → nginx serve, healthcheck) | 0001 |
| P1-10 | [x] | `nginx/default.conf`: SPA fallback, gzip, caching, security headers, commented `/api` | 0004 |
| P1-11 | [x] | `docker-compose.yml`: `web` + `ngrok`, reserved `backend`/`db` blocks; `.env.example` | 0003 |
| P1-12 | [x] | `backend/README.md` placeholder with Phase 2 contract | 0004 |
| P1-13 | [x] | `site.ts` filled from resume; `projects.ts` pinned = portfolio + GitHub pins; added Experience + Certifications sections | 0007 |
| P1-14 | [~] | Node 20.20.2 installed + `package-lock.json` generated ✅ · Docker Desktop install **failed** (no admin rights, 0x8007029c) · Podman 5.8.2 present but **WSL2 VMs are blocked by policy** (`HCS/ERROR_LOGON_TYPE_NOT_GRANTED`, affects every distro) → 🚫 BLOCKED on IT | 0001 |
| P1-15 | [~] | Verify: `npm run build` passes ✅ (2026-11-28) · `npm run dev` shows real repos — pending | — |
| P1-16 | [x] | Verify: `docker compose up -d --build` in Codespaces → `web` healthy (2026-11-28) | 0006 |
| P1-17 | [x] | ngrok tunnel up via Codespaces secret → https://safari-props-seclusion.ngrok-free.dev (random URL; changes per restart unless `NGROK_DOMAIN` set) | 0003 |
| P1-18 | [x] | `resume.pdf` published (owner chose to keep phone number in the PDF; it's still not rendered on the page) | 0007 |
| P1-22 | [ ] 👤 | Add Credly badge URLs to `certifications[].url` in `site.ts` | 0007 |
| P1-19 | [x] | `git init`, commits, pushed to https://github.com/Ansh-Jain-Chitkara/portfolio (`main`) | 0006 |
| P1-20 | [x] | `.devcontainer/devcontainer.json` for Codespaces (docker-in-docker, Node 20, ngrok secrets) | 0006 |
| P1-21 | [x] | Add Codespaces secret `NGROK_AUTHTOKEN` (github.com/settings/codespaces), create Codespace, run `docker compose up -d --build` | 0006 |

## Phase 2 — Backend API

| ID | | Task | ADR |
|----|---|------|-----|
| P2-01 | [x] | ADR: choose backend stack → Node 20 + Express 5 + TS, reusing frontend types/curation | 0008 |
| P2-02 | [x] | `backend/` service + Dockerfile, `GET /api/health` — verified locally (build, health, 404) and in Codespaces (`docker build -f backend/Dockerfile .` → container `healthy`) (2026-11-29) | 0008 |
| P2-03 | [x] | `GET /api/projects`, `GET /api/profile` — optional `GITHUB_TOKEN`, 10-min in-memory cache (stale-on-error, 502 if empty), mapping/curation shared via `frontend/src/services/projects/github.ts`. Verified locally against live GitHub (2026-12-02) | 0008 |
| P2-03a | [x] | Bug fix (affects Phase 1 too): pinned repos that are **forks** were hidden — 4 of 7 pins missing. Pinned now bypasses fork/archived filter | 0002 |
| P2-04 | [x] | `POST /api/contact` — validation, 5/15 min/IP rate limit, honeypot, Gmail SMTP via Nodemailer (log mode when unset). Verified locally: 400/202/429 + log mode (2026-12-02). Real email send not yet tested | 0009 |
| P2-04a | [ ] 👤 | Turn on Google 2-Step Verification, create an app password, add Codespaces secrets `SMTP_USER` + `SMTP_PASS` | 0009 |
| P2-05 | [x] | Compose `backend` service (always on, healthy-gated, `TRUST_PROXY_HOPS=2`) + nginx `^~ /api/` proxy. Verified in Codespaces: backend + web healthy, `/api/health` ok via nginx, ngrok tunnel up (2026-12-02) | 0010 |
| P2-06 | [x] | `VITE_DATA_SOURCE=api` default in compose; `ContactForm` (field errors, honeypot, a11y) shown only in api mode; Vite dev proxy. Verified locally via `vite preview` → backend (2026-12-02) | 0010 |
| P2-07 | [ ] | Verify full stack in Codespaces: `/api/health`, projects load from `/api`, contact form sends a real email via ngrok URL | 0010 |
| P2-08 | [ ] | Merge `phase2-backend` → `main` (switches live site to api mode) | 0010 |

## Phase 3 — Database

| ID | | Task | ADR |
|----|---|------|-----|
| P3-01 | [ ] | ADR: DB + migration tool (Postgres planned) | new |
| P3-02 | [ ] | `db` service with volume; migrations | 0004 |
| P3-03 | [ ] | Persist contact messages | — |
| P3-04 | [ ] | Move curation (pinned/hidden/overrides) from `projects.ts` into DB | 0002 |
| P3-05 | [ ] | Basic page-view / project-click analytics | — |

## Phase 4 — Optional

| ID | | Task |
|----|---|------|
| P4-01 | [ ] | Admin page (auth) to edit curation & read messages |
| P4-02 | [ ] | CI: GitHub Actions build + push image |
| P4-03 | [ ] | Custom domain |
