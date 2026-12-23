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

/**
 * `record` marks a form that is a character of its own. One record is one
 * card, so it can be picked on one base at a time: Cosmic Ghost Rider is a
 * form of both the Punisher and Ghost Rider, and picking him on one puts the
 * other back to its base rather than showing him twice.
 */
export function chooseVersion(baseId: string, key: string, record = false): void {
  const next = { ...read() };
  if (record) {
    for (const [b, k] of Object.entries(next)) if (k === key && b !== baseId) delete next[b];
  }
  if (key) next[baseId] = key;
  else delete next[baseId];
  storageSet(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(EVENT));
}

/**
 * THE PICKS A CARD MAY WEAR. A form that is a different person is dropped:
 * Jane Foster is in Thor's menu, but both have a card, and turning his into
 * hers would leave one of them missing. Picks saved before that rule are
 * still in readers' browsers, so it is enforced here too. A record claimed
 * twice is kept on its first base only.
 */
export function singleRecords(
  choices: Record<string, string>,
  faceOf: (
    baseId: string,
    key: string,
  ) => { record?: string; person?: true } | undefined,
): Record<string, string> {
  const seen = new Set<string>();
  let out: Record<string, string> | null = null;
  for (const [b, k] of Object.entries(choices)) {
    const face = faceOf(b, k);
    if (!face?.record) continue;
    if (!face.person && !seen.has(k)) {
      seen.add(k);
      continue;
    }
    out ??= { ...choices };
    delete out[b];
  }
  return out ?? choices;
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
