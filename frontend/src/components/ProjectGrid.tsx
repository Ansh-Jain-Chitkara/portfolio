import { site } from '../config/site';
import { useProjects } from '../hooks/useProjects';
import ProjectCard from './ProjectCard';

export default function ProjectGrid() {
  const state = useProjects();

  return (
    <section id="projects" className="section container">
      <h2 className="section__title">Projects</h2>
      {state.status === 'loading' && (
        <div className="grid" aria-busy="true">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="card card--skeleton" />
          ))}
        </div>
      )}
      {state.status === 'error' && (
        <p className="notice">
          Couldn't load projects ({state.error}).{' '}
          <a href={`${site.socials.github}?tab=repositories`} target="_blank" rel="noreferrer">
            See them on GitHub
          </a>
          .
        </p>
      )}
      {state.status === 'ready' &&
        (state.data.length === 0 ? (
          <p className="notice">No public projects yet.</p>
        ) : (
          <div className="grid">
            {state.data.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        ))}
    </section>
  );
}
