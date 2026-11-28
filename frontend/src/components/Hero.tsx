import { site } from '../config/site';
import type { Profile } from '../services/projects';

export default function Hero({ profile }: { profile?: Profile }) {
  const avatar = site.avatarUrl || profile?.avatarUrl;
  const about = site.about || profile?.bio;

  return (
    <section id="about" className="hero container">
      {avatar && <img className="hero__avatar" src={avatar} alt={site.name} width={128} height={128} />}
      <div>
        <p className="hero__eyebrow">Hi, I'm</p>
        <h1 className="hero__name">{site.name}</h1>
        <p className="hero__title">{site.title}</p>
        <p className="hero__tagline">{site.tagline}</p>
        {about && <p className="hero__about">{about}</p>}
        <div className="hero__actions">
          <a className="btn btn--primary" href="#projects">
            View projects
          </a>
          <a className="btn" href={site.socials.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
        {profile?.publicRepos !== undefined && (
          <p className="hero__stats">
            {profile.publicRepos} public repos · {profile.followers ?? 0} followers
          </p>
        )}
      </div>
    </section>
  );
}
