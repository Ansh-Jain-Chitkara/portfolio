/** Client for POST /api/contact (backend/src/contact.ts, decisions/0009). */
export interface ContactInput {
  name: string;
  email: string;
  message: string;
  website: string; // honeypot — always empty for humans
}

export type ContactField = 'name' | 'email' | 'message';
export type FieldErrors = Partial<Record<ContactField, string>>;

export type ContactResult = { ok: true } | { ok: false; error: string; fields?: FieldErrors };

/** The form needs the backend, which only exists in api mode (Phase 2+). */
export const contactFormEnabled = import.meta.env.VITE_DATA_SOURCE === 'api';

export async function sendContact(input: ContactInput): Promise<ContactResult> {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(input),
    });
    if (res.ok) return { ok: true };
    const body = (await res.json().catch(() => ({}))) as { error?: string; fields?: FieldErrors };
    return { ok: false, error: body.error ?? `Something went wrong (${res.status}).`, fields: body.fields };
  } catch {
    return { ok: false, error: 'Network error — please check your connection and try again.' };
  }
}
