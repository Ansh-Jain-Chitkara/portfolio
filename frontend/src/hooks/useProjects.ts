import { useEffect, useState } from 'react';
import { projectsSource, type Profile, type Project } from '../services/projects';

type State<T> = { status: 'loading' } | { status: 'error'; error: string } | { status: 'ready'; data: T };

function useAsync<T>(load: () => Promise<T>): State<T> {
  const [state, setState] = useState<State<T>>({ status: 'loading' });
  useEffect(() => {
    let active = true;
    load()
      .then((data) => active && setState({ status: 'ready', data }))
      .catch((e: unknown) =>
        active && setState({ status: 'error', error: e instanceof Error ? e.message : String(e) }),
      );
    return () => {
      active = false;
    };
  }, []); // load once on mount
  return state;
}

export const useProjects = () => useAsync<Project[]>(() => projectsSource.getProjects());
export const useProfile = () => useAsync<Profile>(() => projectsSource.getProfile());
