import { site } from '../../config/site';
import { cached } from './cache';
import { GITHUB_API, reposPath, reposToProjects, userPath, userToProfile, type GhRepo, type GhUser } from './github';
import type { ProjectsSource } from './types';

/** Phase 1 source: unauthenticated GitHub REST API from the browser (decisions/0002). */
const TTL_MS = 60 * 60 * 1000; // 1 hour

async function gh<T>(path: string): Promise<T> {
  const res = await fetch(GITHUB_API + path, { headers: { Accept: 'application/vnd.github+json' } });
  if (!res.ok) {
    const limited = res.status === 403 || res.status === 429;
    throw new Error(limited ? 'GitHub API rate limit reached. Try again later.' : `GitHub API error ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export const githubSource: ProjectsSource = {
  async getProjects() {
    const user = site.githubUsername;
    const repos = await cached(`repos:${user}`, TTL_MS, () => gh<GhRepo[]>(reposPath(user)));
    return reposToProjects(repos);
  },

  async getProfile() {
    const user = site.githubUsername;
    const u = await cached(`profile:${user}`, TTL_MS, () => gh<GhUser>(userPath(user)));
    return userToProfile(u);
  },
};
