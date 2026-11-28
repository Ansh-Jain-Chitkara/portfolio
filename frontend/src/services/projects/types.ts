/**
 * Data contract between the UI and any data source (see decisions/0004).
 * Phase 2's backend must return these exact shapes from /api/projects and /api/profile.
 */
export interface Project {
  id: string;
  name: string; // repo name (stable key for curation)
  title: string; // display title
  description: string;
  repoUrl: string;
  liveUrl?: string;
  image?: string;
  language?: string;
  topics: string[];
  stars: number;
  forks: number;
  updatedAt: string; // ISO date
  pinned: boolean;
}

export interface Profile {
  login: string;
  name?: string;
  bio?: string;
  avatarUrl?: string;
  htmlUrl: string;
  publicRepos?: number;
  followers?: number;
}

export interface ProjectsSource {
  getProjects(): Promise<Project[]>;
  getProfile(): Promise<Profile>;
}
