# 0007. Resume-driven content and extra sections

- **Status:** Accepted (extends 0005)
- **Date:** 2026-11-28
- **Phase:** 1

## Context
The owner supplied `frontend/public/resume.pdf` and asked for all site content to come from it, with the
GitHub-pinned repos shown first after the `portfolio` repo.

## Decision
- `src/config/site.ts` is populated from the resume: title, about, email, LinkedIn, experience, skills (9 groups),
  certifications, education, awards.
- New sections: **Experience** (timeline) and **Certifications & Education** (incl. Awards & Leadership).
  Page order: Hero → Projects → Experience → Skills → Certifications → Contact. Projects stay first because the
  site's purpose is a project showcase.
- `projects.ts` `pinned` = `portfolio` + the 6 repos pinned on the GitHub profile, in profile order.
  GitHub's REST API doesn't expose profile pins, so this list is maintained manually.
- The **phone number is never rendered** on the page.

## Consequences
- Updating the resume means updating `site.ts` by hand (Phase 3 could move this content to the DB).
- The resume PDF itself is publicly downloadable; it should not contain anything the owner doesn't want public.
- Mobile nav hides the brand and scrolls horizontally to fit 6 links.
