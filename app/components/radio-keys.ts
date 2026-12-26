import type { KeyboardEvent } from "react";

/**
 * ARROW KEYS FOR A ROW OF role="radio" CHIPS.
 *
 * A radio group is one Tab stop: Tab lands on the chosen chip, and the arrows
 * move the choice. Before this every chip was its own Tab stop and the arrows
 * did nothing, which is the opposite of what a screen reader announces for a
 * "radio group". Left and right are mirrored in Arabic, where the row runs the
 * other way. Hidden and disabled chips are skipped.
 *
 * Put it on the element that holds the radios; give a nested row
 * `data-radio-scope` to keep the arrows inside that row.
 */
export function onRadioKeys(e: KeyboardEvent<HTMLElement>) {
  const target = e.target as HTMLElement;
  if (target.getAttribute("role") !== "radio") return;
  const scope = target.closest<HTMLElement>("[data-radio-scope]") ?? e.currentTarget;
  const radios = [
    ...scope.querySelectorAll<HTMLButtonElement>('[role="radio"]'),
  ].filter(
    (r) =>
      !r.disabled &&
      r.offsetParent !== null &&
      /* A row opened inside this one keeps its own arrows. */
      (r.closest("[data-radio-scope]") ?? scope) === scope,
  );
  const i = radios.indexOf(target as HTMLButtonElement);
  if (i < 0) return;
  const back = getComputedStyle(scope).direction === "rtl" ? 1 : -1;
  const step: Record<string, number> = {
    ArrowDown: 1,
    ArrowUp: -1,
    ArrowRight: -back,
    ArrowLeft: back,
  };
  let n: number;
  if (e.key === "Home") n = 0;
  else if (e.key === "End") n = radios.length - 1;
  else if (step[e.key] !== undefined) n = (i + step[e.key]! + radios.length) % radios.length;
  else return;
  const next = radios[n];
  if (!next) return;
  e.preventDefault();
  next.focus();
  next.click();
}

/** The one Tab stop: the chosen chip, or the first when none is chosen. */
export function tabStop(checked: boolean, first: boolean, anyChecked: boolean) {
  return checked || (first && !anyChecked) ? 0 : -1;
}
