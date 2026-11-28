import { site } from '../config/site';

export default function Experience() {
  return (
    <section id="experience" className="section container">
      <h2 className="section__title">Experience</h2>
      <ol className="timeline">
        {site.experience.map((r) => (
          <li key={r.company + r.period} className="timeline__item">
            <div className="timeline__head">
              <h3>
                {r.title} · <span className="timeline__company">{r.company}</span>
              </h3>
              <span className="timeline__period">{r.period}</span>
            </div>
            <ul className="timeline__list">
              {r.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
