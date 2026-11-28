/**
 * Curation layer over the GitHub repo list (see decisions/0002).
 * Phase 3 moves this into the database.
 */
export interface ProjectOverride {
  title?: string;
  description?: string;
  image?: string;
  liveUrl?: string;
  tags?: string[];
}

export const projectsConfig: {
  /** Repo names shown first, in this order. */
  pinned: string[];
  /** Repo names never shown. */
  hidden: string[];
  /** Per-repo display overrides, keyed by repo name. */
  overrides: Record<string, ProjectOverride>;
  includeForks: boolean;
  includeArchived: boolean;
  /** Cap on cards rendered (0 = no cap). */
  maxProjects: number;
} = {
  pinned: [],
  hidden: ['Ansh-Jain-Chitkara'], // profile README repo
  overrides: {
    // 'my-repo': { title: 'My Repo', description: 'Better description', liveUrl: 'https://…' },
  },
  includeForks: false,
  includeArchived: false,
  maxProjects: 0,
};
