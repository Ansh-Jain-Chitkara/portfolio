import { site } from '../config/site';

/** Certifications, education and awards. */
export default function Credentials() {
  const { certifications, education, awards } = site;
  return (
    <section id="credentials" className="section container">
      <h2 className="section__title">Certifications &amp; Education</h2>
      <div className="creds">
        {certifications.map((c) => (
          <article key={c.name} className="cred">
            <h3>{c.url ? <a href={c.url} target="_blank" rel="noreferrer">{c.name}</a> : c.name}</h3>
            <p>
              {c.issuer} · {c.date}
            </p>
          </article>
        ))}
        <article className="cred">
          <h3>{education.degree}</h3>
          <p>
            {education.school} · {education.period} · {education.note}
          </p>
        </article>
      </div>

      <h3 className="subsection__title">Awards &amp; Leadership</h3>
      <ul className="awards">
        {awards.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    </section>
  );
}
