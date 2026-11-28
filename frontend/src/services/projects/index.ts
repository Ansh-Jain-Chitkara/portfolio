import { apiSource } from './apiSource';
import { githubSource } from './githubSource';
import type { ProjectsSource } from './types';

export type { Profile, Project, ProjectsSource } from './types';

/** Selected at build time via VITE_DATA_SOURCE: 'github' (Phase 1, default) | 'api' (Phase 2+). */
export const projectsSource: ProjectsSource =
  import.meta.env.VITE_DATA_SOURCE === 'api' ? apiSource : githubSource;
