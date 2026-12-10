"use client";

import { useEffect, useRef, useState } from "react";
import { m, useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";

/**
 * A butterfly that trails the pointer around the hero on a soft spring, and
 * leans into its turns. Mouse and trackpad only: there is no pointer to follow
 * on a phone, and under reduced motion it stays away entirely.
 */
export default function Butterfly() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 46, damping: 11, mass: 1.1 });
  const sy = useSpring(y, { stiffness: 46, damping: 11, mass: 1.1 });
  const lean = useTransform(useVelocity(sx), [-900, 900], [-28, 28], { clamp: true });

  useEffect(() => {
    const hero = ref.current?.closest("section");
    if (!hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let seen = false;
    const onMove = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      // Sit a little below and to the right, so it never hides what's being pointed at.
      const tx = e.clientX - r.left + 30;
      const ty = e.clientY - r.top + 24;
      if (!seen) {
        // First sighting: start it off to one side so it flies in.
        seen = true;
        sx.jump(tx + 180);
        sy.jump(ty - 120);
        setOn(true);
      }
      x.set(tx);
      y.set(ty);
    };
    hero.addEventListener("pointermove", onMove, { passive: true });
    return () => hero.removeEventListener("pointermove", onMove);
  }, [x, y, sx, sy]);

  return (
    <m.div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 z-[3]"
      style={{ x: sx, y: sy, rotate: lean }}
      initial={false}
      animate={{ opacity: on ? 1 : 0 }}
      transition={{ duration: 0.5 }}
    >
      <svg width="34" height="30" viewBox="-17 -15 34 30" className="-translate-x-1/2 -translate-y-1/2 overflow-visible">
        <ellipse cx="-7" cy="0" rx="8" ry="10.5" fill="var(--color-coral)" opacity="0.92"
          style={{ animation: "wing 0.34s ease-in-out infinite", transformOrigin: "0 0" }} />
        <ellipse cx="7" cy="0" rx="8" ry="10.5" fill="var(--color-yolk-deep)" opacity="0.85"
          style={{ animation: "wing 0.34s ease-in-out 0.05s infinite", transformOrigin: "0 0" }} />
        <path d="M0-7v14" stroke="var(--color-ink-soft)" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    </m.div>
  );
}
