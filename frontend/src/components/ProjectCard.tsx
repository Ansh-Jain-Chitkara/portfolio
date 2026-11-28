import type { Project } from '../services/projects';

const dateFmt = new Intl.DateTimeFormat(undefined, { month: 'short', year: 'numeric' });

export default function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className="card">
      {p.image && <img className="card__image" src={p.image} alt="" loading="lazy" />}
      <div className="card__body">
        <h3 className="card__title">
          {p.title}
          {p.pinned && <span className="badge">Featured</span>}
        </h3>
        <p className="card__desc">{p.description || 'No description yet.'}</p>
        {p.topics.length > 0 && (
          <ul className="tags">
            {p.topics.slice(0, 6).map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>
      <footer className="card__footer">
        <span className="card__meta">
          {p.language && <span>{p.language}</span>}
          <span aria-label={`${p.stars} stars`}>★ {p.stars}</span>
          <span>{dateFmt.format(new Date(p.updatedAt))}</span>
        </span>
        <span className="card__links">
          <a href={p.repoUrl} target="_blank" rel="noreferrer">
            Code
          </a>
          {p.liveUrl && (
            <a href={p.liveUrl} target="_blank" rel="noreferrer">
              Live
            </a>
          )}
        </span>
      </footer>
    </article>
  );
}
