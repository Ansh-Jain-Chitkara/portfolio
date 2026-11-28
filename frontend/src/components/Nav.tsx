import { site } from '../config/site';

const links = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#credentials', label: 'Certifications' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  return (
    <header className="nav">
      <div className="container nav__inner">
        <a href="#about" className="nav__brand">
          {site.name}
        </a>
        <nav aria-label="Primary">
          <ul className="nav__links">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
