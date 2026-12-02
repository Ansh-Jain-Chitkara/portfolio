import { site } from '../../frontend/src/config/site';
import {
  GITHUB_API,
  reposPath,
  reposToProjects,
  userPath,
  userToProfile,
  type GhRepo,
  type GhUser,
} from '../../frontend/src/services/projects/github';
import type { Profile, Project } from '../../frontend/src/services/projects/types';
import { TtlCache } from './cache';

/** Upstream failure (GitHub down / rate-limited / bad token). Surfaces as 502 when nothing is cached. */
export class UpstreamError extends Error {
  status = 502;
}

const TOKEN = process.env.GITHUB_TOKEN?.trim();
const CACHE_TTL_MS = Number(process.env.GITHUB_CACHE_TTL_SECONDS ?? 600) * 1000;
const cache = new TtlCache(CACHE_TTL_MS);

if (!TOKEN) {
  console.warn('[github] GITHUB_TOKEN not set — using unauthenticated API (60 requests/hour).');
}

async function gh<T>(path: string): Promise<T> {
  const res = await fetch(GITHUB_API + path, {
    headers: {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'portfolio-backend',
      ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
    },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    const remaining = res.headers.get('x-ratelimit-remaining');
    throw new UpstreamError(`GitHub API ${res.status}${remaining === '0' ? ' (rate limited)' : ''}`);
  }
  return res.json() as Promise<T>;
}

export function getProjects(): Promise<Project[]> {
  const user = site.githubUsername;
  return cache.get(`projects:${user}`, async () => reposToProjects(await gh<GhRepo[]>(reposPath(user))));
}

export function getProfile(): Promise<Profile> {
  const user = site.githubUsername;
  return cache.get(`profile:${user}`, async () => userToProfile(await gh<GhUser>(userPath(user))));
}
