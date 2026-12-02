/**
 * GitHub REST → Project/Profile mapping, shared by the browser source (githubSource.ts, Phase 1)
 * and the backend (backend/src/github.ts, Phase 2). Must stay free of browser/Vite/Node-only APIs (decisions/0008).
 */
import { projectsConfig } from '../../config/projects';
import { curate } from './curate';
import type { Profile, Project } from './types';

export const GITHUB_API = 'https://api.github.com';

export interface GhRepo {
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

export interface GhUser {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
}

export const reposPath = (user: string) =>
  `/users/${encodeURIComponent(user)}/repos?per_page=100&sort=updated&type=owner`;
export const userPath = (user: string) => `/users/${encodeURIComponent(user)}`;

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

/**
 * Filter forks/archived per config, map, then apply curation (pinned/hidden/overrides + sort).
 * Pinned repos are always kept — several pinned repos on the profile are forks.
 */
export function reposToProjects(repos: GhRepo[]): Project[] {
  const pinned = new Set(projectsConfig.pinned.map((n) => n.toLowerCase()));
  const visible = repos.filter(
    (r) =>
      pinned.has(r.name.toLowerCase()) ||
      ((projectsConfig.includeForks || !r.fork) && (projectsConfig.includeArchived || !r.archived)),
  );
  return curate(visible.map(toProject));
}

export function userToProfile(u: GhUser): Profile {
  return {
    login: u.login,
    name: u.name ?? undefined,
    bio: u.bio ?? undefined,
    avatarUrl: u.avatar_url,
    htmlUrl: u.html_url,
    publicRepos: u.public_repos,
    followers: u.followers,
  };
}
