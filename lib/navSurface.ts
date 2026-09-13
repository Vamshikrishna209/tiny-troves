"use client";

/**
 * Tiny registry telling the nav what it is currently floating over.
 *
 * The page ends on a night scene and a dark footer, where a cream glass bar
 * reads as a grey slab. The nav needs to invert over those.
 *
 * An earlier version had the nav read a `data-nav` attribute off those
 * sections during its own scroll handler. That races: in the frame where the
 * night scene turns dark, the nav's handler runs before React commits the new
 * attribute, so the nav samples the stale value and — with no further scroll
 * events — never corrects itself. Publishing the state explicitly means the
 * nav is notified *after* commit, which removes the ordering problem.
 */

type Entry = { el: HTMLElement; dark: boolean };

const entries = new Map<string, Entry>();
const listeners = new Set<() => void>();

export function registerNavSurface(id: string, el: HTMLElement | null, dark: boolean) {
  if (!el) return;
  const prev = entries.get(id);
  if (prev?.el === el && prev.dark === dark) return;
  entries.set(id, { el, dark });
  listeners.forEach((fn) => fn());
}

export function unregisterNavSurface(id: string) {
  if (entries.delete(id)) listeners.forEach((fn) => fn());
}

export function subscribeNavSurface(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** True when a dark surface currently sits under the nav bar. */
export function isNavOverDark(line = 44): boolean {
  for (const { el, dark } of entries.values()) {
    if (!dark) continue;
    const r = el.getBoundingClientRect();
    if (r.top <= line && r.bottom >= line) return true;
  }
  return false;
}
