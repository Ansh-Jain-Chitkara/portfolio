import { site } from '../config/site';

export default function Skills() {
  return (
    <section id="skills" className="section container">
      <h2 className="section__title">Skills</h2>
      <div className="skills">
        {site.skills.map((g) => (
          <div key={g.group} className="skills__group">
            <h3>{g.group}</h3>
            <ul className="tags">
              {g.items.map((s) => (
                <li key={s} className="tag tag--lg">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
