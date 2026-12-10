"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

/**
 * Pauses CSS ambient animations while a section is off-screen.
 * Attach the returned ref to a wrapper; globals.css does the rest via
 * [data-ambient="paused"]. Meaningful battery win on mobile, where several
 * always-on scenes would otherwise animate the whole page long.
 */
export function useAmbient<T extends HTMLElement>(): RefObject<T | null> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.dataset.ambient = "paused";

    const io = new IntersectionObserver(
      ([entry]) => {
        el.dataset.ambient = entry.isIntersecting ? "running" : "paused";
      },
      { rootMargin: "120px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return ref;
}

/** True once the element has entered the viewport. Never flips back. */
export function useInView<T extends HTMLElement>(
  threshold = 0.25
): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, seen];
}

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    setMatches(mq.matches);
    const on = () => setMatches(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return matches;
}

export const usePrefersReducedMotion = () =>
  useMediaQuery("(prefers-reduced-motion: reduce)");

/**
 * Normalised pointer position (-1..1) written straight to CSS custom
 * properties on the target element — `--px` / `--py`.
 *
 * Deliberately does NOT use React state: this fires on every mousemove, and
 * re-rendering a 200-node SVG at 60fps would be the single worst thing we
 * could do to this page. Children read var(--px) in their own transforms,
 * so the whole parallax costs one style write per rAF tick.
 *
 * Disabled on coarse pointers and under reduced-motion.
 */
export function usePointerParallax<T extends HTMLElement>(): RefObject<T | null> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    // Listen on the whole section: the scene sits behind the hero copy, so
    // moves over the text would never reach the scene's own element.
    const area: HTMLElement = el.closest("section") ?? el;

    let frame = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    // Ease toward the pointer so the scene glides rather than snaps.
    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.setProperty("--px", cx.toFixed(4));
      el.style.setProperty("--py", cy.toFixed(4));
      frame = Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001
        ? requestAnimationFrame(tick)
        : 0;
    };

    const onLeave = () => { tx = 0; ty = 0; if (!frame) frame = requestAnimationFrame(tick); };

    area.addEventListener("pointermove", onMove, { passive: true });
    area.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return ref;
}

/**
 * Mobile stand-in for pointer parallax: drives the same --px/--py from
 * device scroll, so the hero still has depth on a phone.
 */
export function useScrollParallax<T extends HTMLElement>(): RefObject<T | null> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const p = Math.max(-1, Math.min(1, -r.top / Math.max(r.height, 1) * 2));
        el.style.setProperty("--py", p.toFixed(4));
        el.style.setProperty("--px", (p * 0.35).toFixed(4));
        frame = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return ref;
}

/**
 * Progress (0..1) of a tall section passing through the viewport, for
 * scroll-driven storytelling with a sticky stage inside.
 *
 * 0 = the section's top just reached the top of the viewport
 * 1 = its bottom is about to leave
 */
export function useSectionProgress<T extends HTMLElement>(): [
  RefObject<T | null>,
  number
] {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let frame = 0;
    let active = true;

    // The observer only gates *work*, never correctness: whenever it reports a
    // change we re-measure immediately. Without this, jumping straight into a
    // section (an anchor link, or a reload deep in the page) fires a scroll
    // event while `active` is still false, and the section stays frozen at 0.
    const io = new IntersectionObserver(([e]) => {
      active = e.isIntersecting;
      if (active && !frame) frame = requestAnimationFrame(measure);
    }, { rootMargin: "40% 0px" });
    io.observe(el);

    const measure = () => {
      const r = el.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      const p = travel > 0 ? -r.top / travel : r.top < 0 ? 1 : 0;
      setProgress(Math.max(0, Math.min(1, p)));
      frame = 0;
    };

    const onScroll = () => {
      if (frame || !active) return;
      frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return [ref, progress];
}

/** Maps section progress to a discrete step index, with a little lead-in/out. */
export function stepFrom(progress: number, count: number, lead = 0.08) {
  const p = (progress - lead) / (1 - lead * 2);
  return Math.max(0, Math.min(count - 1, Math.floor(p * count)));
}

/**
 * Maps section progress (0..1) onto a journey through `count` stops that
 * rests at each one: the value sits on a whole number for `rest` of the scroll
 * (standing at that stop), then eases to the next. Used where something walks
 * or draws from stop to stop, so each stop gets a still moment and the change
 * happens on arrival rather than somewhere in between.
 *
 * Returns 0 at the first stop … count - 1 at the last.
 */
export function restAndGo(progress: number, count: number, rest: number) {
  const p = Math.max(0, Math.min(1, progress));
  const walk = (1 - rest * count) / (count - 1);
  const leg = rest + walk;
  const k = Math.min(count - 1, Math.floor(p / leg));
  const into = p - k * leg;
  if (k === count - 1 || into <= rest) return k;       // standing at stop k
  const t = Math.min(1, (into - rest) / walk);
  return k + t * t * (3 - 2 * t);                      // setting off and arriving gently
}
