import { projectsConfig } from '../../config/projects';
import type { Project } from './types';

/** Apply pinned/hidden/overrides and sort: pinned (config order) → stars → recently updated. */
export function curate(projects: Project[]): Project[] {
  const { pinned, hidden, overrides, maxProjects } = projectsConfig;
  const hiddenSet = new Set(hidden.map((n) => n.toLowerCase()));
  const pinIndex = new Map(pinned.map((n, i) => [n.toLowerCase(), i]));

  const result = projects
    .filter((p) => !hiddenSet.has(p.name.toLowerCase()))
    .map((p) => {
      const o = overrides[p.name] ?? {};
      return {
        ...p,
        title: o.title ?? p.title,
        description: o.description ?? p.description,
        image: o.image ?? p.image,
        liveUrl: o.liveUrl ?? p.liveUrl,
        topics: o.tags ?? p.topics,
        pinned: pinIndex.has(p.name.toLowerCase()),
      };
    })
    .sort((a, b) => {
      const pa = pinIndex.get(a.name.toLowerCase());
      const pb = pinIndex.get(b.name.toLowerCase());
      if (pa !== undefined || pb !== undefined) {
        return (pa ?? Infinity) - (pb ?? Infinity);
      }
      if (b.stars !== a.stars) return b.stars - a.stars;
      return Date.parse(b.updatedAt) - Date.parse(a.updatedAt);
    });

  return maxProjects > 0 ? result.slice(0, maxProjects) : result;
}
