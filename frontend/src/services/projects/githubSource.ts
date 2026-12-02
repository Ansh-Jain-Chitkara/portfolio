import { site } from '../../config/site';
import { projectsConfig } from '../../config/projects';
import { cached } from './cache';
import { curate } from './curate';
import type { Profile, Project, ProjectsSource } from './types';

/** Phase 1 source: unauthenticated GitHub REST API from the browser (decisions/0002). */
const API = 'https://api.github.com';
const TTL_MS = 60 * 60 * 1000; // 1 hour

interface GhRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  updated_at: string;
  fork: boolean;
  archived: boolean;
}

interface GhUser {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
}

async function gh<T>(path: string): Promise<T> {
  const res = await fetch(API + path, { headers: { Accept: 'application/vnd.github+json' } });
  if (!res.ok) {
    const limited = res.status === 403 || res.status === 429;
    throw new Error(limited ? 'GitHub API rate limit reached. Try again later.' : `GitHub API error ${res.status}`);
  }
  return res.json() as Promise<T>;
}

function toProject(r: GhRepo): Project {
  return {
    id: String(r.id),
    name: r.name,
    title: r.name.replace(/[-_]/g, ' '),
    description: r.description ?? '',
    repoUrl: r.html_url,
    liveUrl: r.homepage || undefined,
    language: r.language ?? undefined,
    topics: r.topics ?? [],
    stars: r.stargazers_count,
    forks: r.forks_count,
    updatedAt: r.pushed_at || r.updated_at,
    pinned: false,
  };
}

export const githubSource: ProjectsSource = {
  async getProjects() {
    const user = encodeURIComponent(site.githubUsername);
    const repos = await cached(`repos:${site.githubUsername}`, TTL_MS, () =>
      gh<GhRepo[]>(`/users/${user}/repos?per_page=100&sort=updated&type=owner`),
    );
    // Pinned repos are always kept — several pinned repos on the profile are forks.
    const pinned = new Set(projectsConfig.pinned.map((n) => n.toLowerCase()));
    const visible = repos.filter(
      (r) =>
        pinned.has(r.name.toLowerCase()) ||
        ((projectsConfig.includeForks || !r.fork) && (projectsConfig.includeArchived || !r.archived)),
    );
    return curate(visible.map(toProject));
  },

  async getProfile() {
    const user = encodeURIComponent(site.githubUsername);
    const u = await cached(`profile:${site.githubUsername}`, TTL_MS, () => gh<GhUser>(`/users/${user}`));
    return {
      login: u.login,
      name: u.name ?? undefined,
      bio: u.bio ?? undefined,
      avatarUrl: u.avatar_url,
      htmlUrl: u.html_url,
      publicRepos: u.public_repos,
      followers: u.followers,
    } satisfies Profile;
  },
};
