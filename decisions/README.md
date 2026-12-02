# Architecture Decision Records

Every non-trivial decision is recorded here as a short ADR, so that any future session (human or AI)
can recover *why* the project looks the way it does without re-reading the whole history.

## Index

| #    | Title                                             | Status   | Phase |
|------|---------------------------------------------------|----------|-------|
| 0001 | [Frontend stack: React + Vite + TypeScript](0001-frontend-stack-react-vite.md) | Accepted | 1 |
| 0002 | [GitHub data: live API with curation config](0002-github-data-live-api-with-curation.md) | Accepted | 1 |
| 0003 | [ngrok runs as a docker-compose service](0003-ngrok-as-compose-service.md) | Accepted | 1 |
| 0004 | [Phased architecture and swappable data layer](0004-phased-architecture-and-data-layer.md) | Accepted | 1–3 |
| 0005 | [Phase 1 sections](0005-phase1-sections.md) | Accepted | 1 |
| 0006 | [Run the container stack in GitHub Codespaces](0006-run-containers-in-codespaces.md) | Accepted | 1 |
| 0007 | [Resume-driven content and extra sections](0007-resume-driven-content.md) | Accepted | 1 |
| 0008 | [Backend stack: Node 20 + Express 5 + TypeScript](0008-backend-stack-node-express-ts.md) | Accepted | 2 |
| 0009 | [Contact form notifications via Gmail SMTP](0009-contact-email-gmail-smtp.md) | Accepted | 2 |
| 0010 | [Phase 2 wiring: nginx → backend, api mode by default](0010-phase2-wiring-nginx-backend.md) | Accepted | 2 |

## Template

Copy this into `NNNN-short-title.md` (next free number) and add a row to the index.

```markdown
# NNNN. Title

- **Status:** Proposed | Accepted | Superseded by NNNN
- **Date:** YYYY-MM-DD
- **Phase:** 1 | 2 | 3

## Context
What problem or force prompted this decision?

## Decision
What we chose, stated plainly.

## Alternatives considered
- Option — why not.

## Consequences
What gets easier, what gets harder, what we must remember later.
```
