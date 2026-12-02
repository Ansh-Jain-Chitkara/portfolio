/**
 * In-memory TTL cache for upstream (GitHub) data.
 * - Fresh hit → served from memory.
 * - Expired → refetch; concurrent callers share one in-flight request.
 * - Refetch fails → serve the stale value if we have one (GitHub outage / rate limit), else rethrow.
 */
interface Entry<T> {
  value?: T;
  fetchedAt: number;
  inflight?: Promise<T>;
}

export class TtlCache {
  private entries = new Map<string, Entry<unknown>>();

  constructor(private readonly ttlMs: number) {}

  async get<T>(key: string, loader: () => Promise<T>): Promise<T> {
    const entry = (this.entries.get(key) ?? { fetchedAt: 0 }) as Entry<T>;
    this.entries.set(key, entry);

    if (entry.value !== undefined && Date.now() - entry.fetchedAt < this.ttlMs) return entry.value;
    if (entry.inflight) return entry.inflight;

    entry.inflight = loader()
      .then((value) => {
        entry.value = value;
        entry.fetchedAt = Date.now();
        return value;
      })
      .catch((err: unknown) => {
        if (entry.value !== undefined) {
          console.warn(`[cache] refresh of "${key}" failed, serving stale value:`, (err as Error).message);
          return entry.value;
        }
        throw err;
      })
      .finally(() => {
        entry.inflight = undefined;
      });

    return entry.inflight;
  }
}
