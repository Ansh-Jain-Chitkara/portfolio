import nodemailer, { type Transporter } from 'nodemailer';

/**
 * Contact notifications via Gmail SMTP + app password (decisions/0009).
 * Not configured (no SMTP_USER/SMTP_PASS) → "log mode": messages are only written to the logs.
 */
export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

const SMTP_USER = process.env.SMTP_USER?.trim();
const SMTP_PASS = process.env.SMTP_PASS?.replace(/\s+/g, ''); // Google shows app passwords as "abcd efgh ..."
const CONTACT_TO = process.env.CONTACT_TO?.trim() || SMTP_USER;

let transporter: Transporter | undefined;
if (SMTP_USER && SMTP_PASS) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT ?? 465),
    secure: Number(process.env.SMTP_PORT ?? 465) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10_000,
    socketTimeout: 15_000,
  });
} else {
  console.warn('[mailer] SMTP_USER/SMTP_PASS not set — contact messages will only be logged.');
}

export const mailEnabled = () => transporter !== undefined;

/** Verify credentials at startup so a bad app password shows up in the logs immediately. */
export async function verifyMailer(): Promise<void> {
  if (!transporter) return;
  try {
    await transporter.verify();
    console.log(`[mailer] SMTP ready → notifications go to ${CONTACT_TO}`);
  } catch (err) {
    console.error('[mailer] SMTP verify failed:', (err as Error).message);
  }
}

export async function sendContactNotification(msg: ContactMessage): Promise<void> {
  if (!transporter) {
    console.log('[contact] (log mode)', JSON.stringify(msg));
    return;
  }
  await transporter.sendMail({
    // Gmail only sends as the authenticated account; the visitor goes in Reply-To.
    from: { name: 'Portfolio contact form', address: SMTP_USER! },
    to: CONTACT_TO,
    replyTo: { name: msg.name, address: msg.email },
    subject: `Portfolio message from ${msg.name}`,
    text: `From: ${msg.name} <${msg.email}>\n\n${msg.message}\n\n— sent via the portfolio contact form`,
  });
}
