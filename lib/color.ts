/** Tiny hex lerp — used to interpolate the sky through the day. */
export function mixHex(a: string, b: string, t: number): string {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const r = Math.round((pa >> 16) + ((pb >> 16) - (pa >> 16)) * t);
  const g = Math.round(((pa >> 8) & 255) + (((pb >> 8) & 255) - ((pa >> 8) & 255)) * t);
  const bl = Math.round((pa & 255) + ((pb & 255) - (pa & 255)) * t);
  return `#${((r << 16) | (g << 8) | bl).toString(16).padStart(6, "0")}`;
}

/** Continuous position across N keyframes: returns [index, localT]. */
export function frame(progress: number, count: number): [number, number] {
  const x = Math.max(0, Math.min(0.9999, progress)) * (count - 1);
  const i = Math.floor(x);
  return [i, x - i];
}
