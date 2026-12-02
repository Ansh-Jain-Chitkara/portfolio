import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { sendContactNotification, type ContactMessage } from './mailer';

/** Upstream mail failure → 502 with a message the UI can show. */
class MailError extends Error {
  status = 502;
  expose = true;
}

const LIMITS = { name: 100, email: 254, messageMin: 10, messageMax: 5000 };
// Pragmatic check (one @, a dot in the domain, no whitespace); the real test is whether a reply arrives.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Validation = { ok: true; value: ContactMessage } | { ok: false; errors: Record<string, string> };

export function validateContact(body: unknown): Validation {
  const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
  // Collapse control chars/newlines in single-line fields (they end up in mail headers / subject).
  const name = str(b.name).replace(/[\u0000-\u001f\u007f]+/g, ' ');
  const email = str(b.email);
  const message = str(b.message);

  const errors: Record<string, string> = {};
  if (!name) errors.name = 'Name is required.';
  else if (name.length > LIMITS.name) errors.name = `Name must be at most ${LIMITS.name} characters.`;
  if (!EMAIL_RE.test(email) || email.length > LIMITS.email) errors.email = 'Enter a valid email address.';
  if (message.length < LIMITS.messageMin) errors.message = `Message must be at least ${LIMITS.messageMin} characters.`;
  else if (message.length > LIMITS.messageMax) errors.message = `Message must be at most ${LIMITS.messageMax} characters.`;

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, value: { name, email, message } };
}

export function contactRouter() {
  const router = Router();

  // 5 submissions per IP per 15 min (req.ip is the real client because of `trust proxy`, decisions/0008).
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: Number(process.env.CONTACT_RATE_LIMIT ?? 5),
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many messages. Please try again later.' },
  });

  router.post('/', limiter, async (req, res) => {
    // Honeypot: real users never see the `website` field; bots fill it. Pretend success, send nothing.
    if (typeof req.body?.website === 'string' && req.body.website.trim() !== '') {
      res.status(202).json({ ok: true });
      return;
    }

    const result = validateContact(req.body);
    if (!result.ok) {
      res.status(400).json({ error: 'Please fix the highlighted fields.', fields: result.errors });
      return;
    }

    try {
      await sendContactNotification(result.value);
    } catch (err) {
      console.error('[contact] send failed:', (err as Error).message);
      throw new MailError("Couldn't send your message right now. Please email me directly instead.");
    }
    res.status(202).json({ ok: true });
  });

  return router;
}
