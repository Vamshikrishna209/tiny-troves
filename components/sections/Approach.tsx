"use client";

import { useEffect, useState } from "react";
import { Glyph } from "@/components/art/Icons";
import { useInView } from "@/lib/hooks";
import { approach } from "@/lib/content";
import Eyebrow from "@/components/ui/Eyebrow";

const ICONS = ["heart", "ball", "leaf", "brush", "puzzle"];
// Same tone per idea as the Welcome section: Care · Play · Explore · Create · Connect.
const HUES = [
  "var(--color-coral)",
  "var(--color-yolk)",
  "var(--color-sage)",
  "var(--color-lilac)",
  "var(--color-sky)",
];
const DEEP = [
  "var(--color-coral-deep)",
  "var(--color-yolk-deep)",
  "var(--color-sage-deep)",
  "var(--color-lilac-deep)",
  "var(--color-sky-deep)",
];

export default function Approach() {
  const [ref, seen] = useInView<HTMLElement>(0.3);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  /* Cycles on its own — the brief is explicit that parents shouldn't have to
     click everything. Pointer interaction pauses it and takes over. */
  useEffect(() => {
    if (!seen || held) return;
    const id = setInterval(() => setActive((a) => (a + 1) % approach.length), 3400);
    return () => clearInterval(id);
  }, [seen, held]);

  const cur = approach[active];

  return (
    <section id="approach" ref={ref} className="relative overflow-hidden py-24 sm:py-32">
      <div
        className="absolute inset-0 -z-10 transition-colors duration-[900ms]"
        style={{ background: "linear-gradient(180deg, var(--color-cream) 0%, var(--color-sky-50) 100%)" }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-[46rem] text-center">
          <Eyebrow tone="sage" className="mx-auto mb-4">Our approach</Eyebrow>
          <h2 className="text-title text-ink">
            How children{" "}
            <span className="italic transition-colors duration-700" style={{ color: DEEP[active] }}>learn here</span>
          </h2>
          <p className="text-lede mx-auto mt-5 max-w-[52ch] text-ink-soft">
            At Tiny Troves, children feel cared for, learn through joyful play and
            grow at their own pace. We nurture curiosity, confidence and the unique
            spark in every child.
          </p>
        </div>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16">
          {/* ------------------------------------------------- ecosystem */}
          <div
            className="relative mx-auto aspect-square w-full max-w-[min(88vw,480px)]"
            onPointerLeave={() => setHeld(false)}
          >
            <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
              {/* connecting web */}
              {approach.map((_, i) =>
                approach.map((__, j) => {
                  if (j <= i) return null;
                  const A = pos(i), B = pos(j);
                  const on = i === active || j === active;
                  return (
                    <line
                      key={`${i}-${j}`}
                      x1={A.x} y1={A.y} x2={B.x} y2={B.y}
                      stroke={on ? HUES[active] : "#fff"}
                      strokeWidth={on ? 3 : 2}
                      opacity={on ? 0.9 : 0.9}
                      style={{ transition: "stroke 600ms ease, opacity 600ms ease, stroke-width 600ms ease" }}
                    />
                  );
                })
              )}
              {/* centre halo */}
              <circle cx="200" cy="200" r="76" fill={HUES[active]} opacity="0.24"
                style={{ transition: "fill 800ms ease" }} />
              <circle cx="200" cy="200" r="60" fill="#fff" />
            </svg>

            {/* centre: the one idea everything points to */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center transition-colors duration-700" style={{ color: DEEP[active] }}>
                {Glyph.star({ className: "h-10 w-10" })}
              </span>
              <span className="mt-1 block font-display text-[1.05rem] leading-[1.05] transition-colors duration-700" style={{ color: DEEP[active] }}>
                Every Child
                <br />
                Shines
              </span>
            </div>

            {/* orbit nodes */}
            {approach.map((a, i) => {
              const { x, y } = pos(i);
              const on = i === active;
              return (
                <button
                  key={a.key}
                  onPointerEnter={() => { setHeld(true); setActive(i); }}
                  onFocus={() => { setHeld(true); setActive(i); }}
                  onClick={() => { setHeld(true); setActive(i); }}
                  className="absolute grid place-items-center rounded-full transition-[width,height,transform,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    left: `${(x / 400) * 100}%`,
                    top: `${(y / 400) * 100}%`,
                    width: on ? 92 : 78,
                    height: on ? 92 : 78,
                    transform: "translate(-50%, -50%)",
                    background: on ? HUES[i] : "#fff",
                    color: on ? "#fff" : DEEP[i],
                    boxShadow: on
                      ? "0 10px 28px -8px rgba(120,92,52,0.34)"
                      : "0 3px 10px -4px rgba(120,92,52,0.2)",
                  }}
                  aria-label={`${a.label} — ${a.blurb}`}
                  aria-pressed={on}
                >
                  <span className="flex flex-col items-center gap-0.5">
                    {Glyph[ICONS[i]]({ className: on ? "h-6 w-6" : "h-5 w-5" })}
                    <span className="font-display text-[0.75rem] leading-tight">{a.label}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* ----------------------------------------------------- copy */}
          <div>
            <div key={cur.key} style={{ animation: "eco-in 560ms var(--ease-soft) both" }}>
              <h3 className="font-display text-[2rem] leading-none" style={{ color: DEEP[active] }}>
                {cur.label}
              </h3>
              <p className="mt-2 font-display text-[1.25rem] leading-snug text-ink">{cur.blurb}</p>
              <p className="mt-3 text-[0.97rem] leading-relaxed text-ink-soft">{cur.detail}</p>
            </div>

            <ul className="mt-8 space-y-1.5">
              {approach.map((a, i) => (
                <li key={a.key}>
                  <button
                    onClick={() => { setHeld(true); setActive(i); }}
                    className="group flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-[background-color,box-shadow] duration-300 hover:bg-white/80"
                    style={i === active ? { background: "#fff", boxShadow: "0 2px 6px -2px rgba(120,92,52,0.14), 0 8px 20px -10px rgba(120,92,52,0.18)" } : undefined}
                  >
                    <span
                      className="h-1.5 rounded-full transition-[width,background-color] duration-500"
                      style={{ width: i === active ? 28 : 12, background: HUES[i] }}
                    />
                    <span
                      className="text-[0.92rem] font-medium transition-colors"
                      style={{ color: i === active ? "var(--color-ink)" : "var(--color-ink-soft)" }}
                    >
                      {a.line}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes eco-in {
          from { opacity: 0; transform: translate3d(0, 10px, 0) scale(0.97); }
          to   { opacity: 1; transform: none; }
        }
      `}</style>
    </section>
  );
}

/** Five nodes on a circle, first one at top. */
function pos(i: number) {
  const angle = (i / 5) * Math.PI * 2 - Math.PI / 2;
  return { x: 200 + Math.cos(angle) * 152, y: 200 + Math.sin(angle) * 152 };
}
