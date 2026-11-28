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
  // This portfolio first, then the repos pinned on github.com/Ansh-Jain-Chitkara (same order).
  // GitHub's REST API doesn't expose profile pins, so keep this list in sync manually.
  pinned: [
    'portfolio',
    'AJ-django-notes-app',
    'AJ-Wanderlust-Mega-Project',
    'Ansh-k8s-kind-voting-app',
    'ansh-retail-store-sample-app',
    'Cloud-Automation-Terraform',
    'jenkins-shared-libraries',
  ],
  hidden: ['Ansh-Jain-Chitkara'], // profile README repo
  overrides: {
    // 'my-repo': { title: 'My Repo', description: 'Better description', liveUrl: 'https://…' },
  },
  includeForks: false,
  includeArchived: false,
  maxProjects: 0,
};
