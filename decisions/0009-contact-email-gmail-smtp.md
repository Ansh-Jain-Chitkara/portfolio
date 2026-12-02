# 0009. Contact form notifications via Gmail SMTP

- **Status:** Accepted
- **Date:** 2026-12-02
- **Phase:** 2

## Context
`POST /api/contact` (P2-04) must notify the owner of new messages. Persistence comes in Phase 3. The owner has a
personal Gmail account and no custom domain.

## Decision
- **Nodemailer → `smtp.gmail.com:465`** authenticated with a **Google app password** (requires 2-Step Verification).
  Env: `SMTP_USER`, `SMTP_PASS`, optional `CONTACT_TO` (defaults to `SMTP_USER`), `SMTP_HOST`/`SMTP_PORT` overridable.
  Secrets live in Codespaces secrets / `.env`, never in git.
- Mail is sent **from** the owner's Gmail (Gmail rejects other senders) with the visitor in **Reply-To**.
- **No SMTP config → log mode:** valid messages are written to the backend log, so dev and CI work without secrets.
- `transporter.verify()` at startup logs a clear error for bad credentials.
- **Abuse controls:** `express-rate-limit` 5 posts / 15 min / IP (`CONTACT_RATE_LIMIT`), a hidden `website`
  honeypot field (bots get a fake 202), 10 kB body limit, length limits, control characters stripped from the name
  (it appears in the subject).
- **API:** `202 {ok:true}` · `400 {error, fields}` · `429 {error}` · `502 {error}` (send failed, user-facing message).

## Alternatives considered
- **Resend / SendGrid API** — better deliverability and no Google account coupling, but another account + key, and
  the free sender address is a shared domain.
- **Log only** — zero setup, but the owner would never see messages until Phase 3.

## Consequences
- Gmail caps sending (~500/day) — irrelevant at this volume; the rate limit keeps it far below.
- Revoking the app password at myaccount.google.com/apppasswords instantly disables sending.
- Phase 3 adds DB persistence before sending, so a mail failure no longer loses the message.
