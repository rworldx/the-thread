import { useSyncExternalStore } from "react";
import { storageGet, storageSet } from "@/lib/storage";

/**
 * THE FORM A READER PICKED, per character, kept in localStorage.
 *
 * Picking Immortal Hulk from the versions menu is a statement about how the
 * reader thinks of the Hulk, so it follows them: the characters grid and the
 * tier board show that form's art and name until they pick another. Only a
 * pick from the menu saves; arriving on a version page by a link does not,
 * or browsing Maestro's own page would quietly turn the Hulk's card into him.
 *
 * Stored as { baseId: key }, the key being SwitcherItem.key. Picking the base
 * removes the entry. A key that no longer names a form is ignored by readers.
 */
const KEY = "versions:v1";
const EVENT = "thread:versions";
const EMPTY: Record<string, string> = {};

let cacheRaw: string | null = null;
let cacheValue: Record<string, string> = EMPTY;

function read(): Record<string, string> {
  const raw = storageGet(KEY);
  if (raw === cacheRaw) return cacheValue;
  cacheRaw = raw;
  try {
    const v = raw ? JSON.parse(raw) : null;
    cacheValue = v && typeof v === "object" && !Array.isArray(v) ? v : EMPTY;
  } catch {
    cacheValue = EMPTY;
  }
  return cacheValue;
}

export function chooseVersion(baseId: string, key: string): void {
  const next = { ...read() };
  if (key) next[baseId] = key;
  else delete next[baseId];
  storageSet(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(EVENT));
}

/** Every character back to its base form: the Settings menu's reset. */
export function resetVersions(): void {
  storageSet(KEY, "{}");
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void): () => void {
  /* `storage` carries a pick made in another tab; the custom event, one
     made in this tab, which `storage` never reports to its own page. */
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) cb();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(EVENT, cb);
  };
}

/** Every saved pick. Empty during the server render and hydration. */
export function useVersionChoices(): Record<string, string> {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}
