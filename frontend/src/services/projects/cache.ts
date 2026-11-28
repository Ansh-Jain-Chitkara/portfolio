/** Tiny localStorage cache. All access is guarded: storage may be unavailable (private mode, blocked). */
const PREFIX = 'portfolio:';

interface Entry<T> {
  savedAt: number;
  data: T;
}

export function readCache<T>(key: string): Entry<T> | null {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? (JSON.parse(raw) as Entry<T>) : null;
  } catch {
    return null;
  }
}

export function writeCache<T>(key: string, data: T): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify({ savedAt: Date.now(), data }));
  } catch {
    /* ignore quota / unavailable storage */
  }
}

/**
 * Return fresh cache if younger than ttlMs; otherwise run loader.
 * If the loader fails, fall back to stale cache before rethrowing.
 */
export async function cached<T>(key: string, ttlMs: number, loader: () => Promise<T>): Promise<T> {
  const entry = readCache<T>(key);
  if (entry && Date.now() - entry.savedAt < ttlMs) return entry.data;
  try {
    const data = await loader();
    writeCache(key, data);
    return data;
  } catch (err) {
    if (entry) return entry.data;
    throw err;
  }
}
