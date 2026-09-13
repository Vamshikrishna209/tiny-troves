"use client";

import { useEffect, useState } from "react";

/**
 * Reading progress, told as a seedling growing into a flower.
 * Desktop only — on mobile the sticky CTA owns that edge of the screen.
 */
export default function ScrollPlant() {
  const [p, setP] = useState(0);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setP(max > 0 ? Math.min(1, window.scrollY / max) : 0);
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

  const STEM = 168;
  const grown = STEM * p;

  return (
    <div
      className="pointer-events-none fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 lg:block"
      aria-hidden="true"
    >
      <svg width="54" height="210" viewBox="0 0 54 210" fill="none">
        {/* soil */}
        <ellipse cx="27" cy="196" rx="17" ry="5" fill="var(--color-sand)" />

        {/* track */}
        <path d="M27 194V26" stroke="var(--color-hairline)" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />

        {/* grown stem */}
        <path
          d="M27 194V26"
          stroke="var(--color-sage-deep)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={STEM}
          strokeDashoffset={STEM - grown}
          style={{ transition: "stroke-dashoffset 220ms linear" }}
        />

        {/* leaves unfurl at thresholds */}
        {[
          { at: 0.22, y: 160, dir: -1 },
          { at: 0.45, y: 124, dir: 1 },
          { at: 0.68, y: 88, dir: -1 },
        ].map((l, i) => {
          const on = p >= l.at;
          return (
            <path
              key={i}
              d={`M27 ${l.y}q${18 * l.dir} -6 ${21 * l.dir} -19q-16 1 -21 19Z`}
              fill="var(--color-sage)"
              style={{
                opacity: on ? 1 : 0,
                transform: on ? "scale(1)" : "scale(0.3)",
                transformOrigin: `27px ${l.y}px`,
                transition: "opacity 420ms var(--ease-soft), transform 520ms var(--ease-swing)",
              }}
            />
          );
        })}

        {/* bloom at the finish */}
        <g
          style={{
            opacity: p > 0.9 ? 1 : 0,
            transform: p > 0.9 ? "scale(1)" : "scale(0.2)",
            transformOrigin: "27px 24px",
            transition: "opacity 400ms var(--ease-soft), transform 620ms var(--ease-swing)",
          }}
        >
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="27" cy="14" rx="6" ry="10" fill="var(--color-coral)" transform={`rotate(${a} 27 24)`} />
          ))}
          <circle cx="27" cy="24" r="5.5" fill="var(--color-yolk)" />
        </g>
      </svg>
    </div>
  );
}
