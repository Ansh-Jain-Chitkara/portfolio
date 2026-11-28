import type { Profile, Project, ProjectsSource } from './types';

/**
 * Phase 2 source: our own backend behind nginx at /api (decisions/0004).
 * The backend does GitHub fetching (with a token + server cache) and curation, and returns the
 * shapes defined in ./types.ts. Enable with VITE_DATA_SOURCE=api.
 */
async function api<T>(path: string): Promise<T> {
  const res = await fetch(`/api${path}`, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json() as Promise<T>;
}

export const apiSource: ProjectsSource = {
  getProjects: () => api<Project[]>('/projects'),
  getProfile: () => api<Profile>('/profile'),
};
