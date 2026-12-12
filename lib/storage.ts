/**
 * localStorage THAT CANNOT THROW.
 *
 * Safari with "Block all cookies", some in-app webviews and a full quota all
 * throw on `localStorage` access, and an uncaught throw during render took
 * the whole path page down for that reader. Ticks and the theme are a
 * convenience: when storage is refused, the site works without them.
 */
export function storageGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function storageSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* Refused or full: keep going without saving. */
  }
}

export function storageRemove(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* Nothing to remove if storage is refused. */
  }
}
