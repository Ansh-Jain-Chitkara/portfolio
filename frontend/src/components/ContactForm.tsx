import { useState, type FormEvent } from 'react';
import { sendContact, type ContactField, type FieldErrors } from '../services/contact';

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'error'; message: string };

const empty = { name: '', email: '', message: '', website: '' };

/** Phase 2 contact form → POST /api/contact (decisions/0009). Server is the source of truth for validation. */
export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  const set = (k: keyof typeof empty) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (k in fieldErrors) setFieldErrors((f) => ({ ...f, [k]: undefined }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus({ kind: 'sending' });
    const result = await sendContact(values);
    if (result.ok) {
      setValues(empty);
      setFieldErrors({});
      setStatus({ kind: 'sent' });
    } else {
      setFieldErrors(result.fields ?? {});
      setStatus({ kind: 'error', message: result.error });
    }
  }

  if (status.kind === 'sent') {
    return (
      <div className="form__done" role="status">
        <p>Thanks — your message is on its way. I'll get back to you soon.</p>
        <button type="button" className="btn" onClick={() => setStatus({ kind: 'idle' })}>
          Send another
        </button>
      </div>
    );
  }

  const field = (k: ContactField, label: string, input: JSX.Element) => (
    <label className="form__field">
      <span>{label}</span>
      {input}
      {fieldErrors[k] && (
        <span className="form__error" id={`${k}-error`}>
          {fieldErrors[k]}
        </span>
      )}
    </label>
  );
  const aria = (k: ContactField) =>
    fieldErrors[k] ? { 'aria-invalid': true, 'aria-describedby': `${k}-error` } : {};

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="form__row">
        {field(
          'name',
          'Name',
          <input name="name" autoComplete="name" required maxLength={100} value={values.name} onChange={set('name')} {...aria('name')} />,
        )}
        {field(
          'email',
          'Email',
          <input name="email" type="email" autoComplete="email" required maxLength={254} value={values.email} onChange={set('email')} {...aria('email')} />,
        )}
      </div>
      {field(
        'message',
        'Message',
        <textarea name="message" rows={5} required minLength={10} maxLength={5000} value={values.message} onChange={set('message')} {...aria('message')} />,
      )}

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div className="form__hp" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
        </label>
      </div>

      {status.kind === 'error' && (
        <p className="form__alert" role="alert">
          {status.message}
        </p>
      )}
      <button type="submit" className="btn btn--primary" disabled={status.kind === 'sending'}>
        {status.kind === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
