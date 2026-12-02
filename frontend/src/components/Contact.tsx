import { site } from '../config/site';
import { contactFormEnabled } from '../services/contact';
import ContactForm from './ContactForm';

/** Links + resume always; the form only when the backend exists (api mode, decisions/0009). */
export default function Contact() {
  const { email, resumeUrl, socials } = site;
  const links = [
    email && { href: `mailto:${email}`, label: 'Email' },
    socials.github && { href: socials.github, label: 'GitHub' },
    socials.linkedin && { href: socials.linkedin, label: 'LinkedIn' },
    socials.twitter && { href: socials.twitter, label: 'Twitter / X' },
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <section id="contact" className="section container">
      <h2 className="section__title">Contact</h2>
      <p className="contact__lead">
        Open to opportunities and collaborations —{' '}
        {contactFormEnabled ? 'send me a message or reach out anywhere below.' : 'reach out anywhere below.'}
      </p>
      {contactFormEnabled && <ContactForm />}
      <div className="hero__actions">
        {links.map((l) => (
          <a key={l.label} className="btn" href={l.href} target="_blank" rel="noreferrer">
            {l.label}
          </a>
        ))}
        {resumeUrl && (
          <a className="btn btn--primary" href={resumeUrl} download>
            Download resume
          </a>
        )}
      </div>
    </section>
  );
}
