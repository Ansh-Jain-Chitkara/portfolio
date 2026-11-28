/**
 * All personal content lives here. Fields marked TODO are placeholders for the owner to fill in.
 * Avatar and bio fall back to the GitHub profile when left empty.
 */
export const site = {
  githubUsername: 'Ansh-Jain-Chitkara',
  name: 'Ansh Jain',
  title: 'Software Developer', // TODO: your headline
  tagline: 'I build things for the web and beyond.', // TODO
  about:
    '', // TODO: 2–3 sentences about you. Empty → GitHub bio is used.
  avatarUrl: '', // Empty → GitHub avatar is used.
  location: '', // TODO (optional)
  email: '', // TODO: e.g. you@example.com — hidden when empty
  resumeUrl: '', // TODO: add frontend/public/resume.pdf, then set this to '/resume.pdf'. Hidden when empty.
  socials: {
    github: 'https://github.com/Ansh-Jain-Chitkara',
    linkedin: '', // TODO
    twitter: '',
  },
  skills: [
    // TODO: edit to match your stack
    { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'Java'] },
    { group: 'Frontend', items: ['React', 'HTML', 'CSS'] },
    { group: 'Backend', items: ['Node.js', 'REST APIs'] },
    { group: 'DevOps & Tools', items: ['Docker', 'nginx', 'Git', 'Linux'] },
  ],
} as const;

export type SiteConfig = typeof site;
