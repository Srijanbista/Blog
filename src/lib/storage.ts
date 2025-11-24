type StorageValue<T> = T | null;

const isBrowser = () => typeof window !== "undefined";

export const safeStorage = {
  get<T>(key: string): StorageValue<T> {
    if (!isBrowser()) return null;
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  },
  set<T>(key: string, value: T) {
    if (!isBrowser()) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // noop
    }
  },
  remove(key: string) {
    if (!isBrowser()) return;
    try {
      window.localStorage.removeItem(key);
    } catch {
      // noop
    }
  },
};

