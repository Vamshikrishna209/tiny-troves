"use client";

import { useEffect, useRef, useState } from "react";
import { Arrow, Button } from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { useVisitDialog } from "@/components/ui/VisitDialog";
import { useSectionProgress } from "@/lib/hooks";
import { admissionSteps, school } from "@/lib/content";

const HUES = [
  "var(--color-coral)",
  "var(--color-yolk)",
  "var(--color-sage)",
  "var(--color-sky)",
  "var(--color-lilac)",
];

/** The five milestones, in the SVG's own coordinate space. */
const PTS: [number, number][] = [
  [70, 150], [330, 92], [600, 124], [870, 68], [1130, 40],
];

/**
 * A Catmull-Rom spline through the points, emitted as cubic beziers.
 * Building the path *from* the milestone positions guarantees every marker
 * sits exactly on the line — placing markers by eye over a hand-written curve
 * is what made the first version drift.
 */
function splineThrough(pts: [number, number][]): string {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x} ${c1y}, ${c2x} ${c2y}, ${p2[0]} ${p2[1]}`;
  }
  return d;
}

const PATH_D = splineThrough(PTS);

export default function Admissions() {
  const [ref, progress] = useSectionProgress<HTMLDivElement>();
  const { open } = useVisitDialog();

  // Measure the real path length so the draw-on is exact at any size.
  const pathRef = useRef<SVGPathElement>(null);
  const [len, setLen] = useState(1400);
  useEffect(() => {
    if (pathRef.current) setLen(pathRef.current.getTotalLength());
  }, []);

  const drawn = Math.min(1, progress * 1.3);
  const reached = (i: number) => drawn >= (PTS[i][0] - PTS[0][0]) / (PTS[4][0] - PTS[0][0]) - 0.04;

  return (
    <section
      id="admissions"
      ref={ref}
      className="relative"
      style={{ height: `${admissionSteps.length * 34 + 90}vh` }}
    >
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden pt-14 sm:pt-0">
        <div
          className="absolute inset-0 -z-10"
          style={{ background: "radial-gradient(100% 80% at 50% 0%, var(--color-yolk-50) 0%, var(--color-cream) 60%)" }}
        />

        <div className="mx-auto w-full max-w-7xl px-5 pt-16 sm:px-8">
          <Reveal className="max-w-[36rem]">
            <p className="mb-2.5 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">
              Admissions
            </p>
            <h2 className="font-display text-[clamp(1.9rem,1.1rem+2.6vw,3.2rem)] leading-[1.02] text-ink">
              Your child&apos;s first{" "}
              <span className="italic text-coral-deep">big adventure.</span>
            </h2>
            <p className="mt-3.5 max-w-[42ch] text-[1rem] leading-relaxed text-ink-soft">
              Five unhurried steps. Start with a visit — everything else follows
              from what you see.
            </p>
          </Reveal>

          {/* ---------- the path: markers and labels live inside the SVG ---- */}
          <div className="mt-6 hidden sm:block">
            <svg viewBox="0 0 1200 210" className="w-full" role="img" aria-label="The five steps from first visit to joining">
              <path d={PATH_D} fill="none" stroke="var(--color-sand)" strokeWidth="9" strokeLinecap="round" />
              <path
                ref={pathRef}
                d={PATH_D}
                fill="none"
                stroke="var(--color-coral)"
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={len}
                strokeDashoffset={len - len * drawn}
                style={{ transition: "stroke-dashoffset 200ms linear" }}
              />

              {admissionSteps.map((s, i) => {
                const [x, y] = PTS[i];
                const on = reached(i);
                return (
                  <g
                    key={s.n}
                    style={{
                      opacity: on ? 1 : 0.28,
                      transform: `translateY(${on ? 0 : 10}px)`,
                      transition: "opacity 600ms var(--ease-soft), transform 600ms var(--ease-swing)",
                    }}
                  >
                    <circle cx={x} cy={y} r="21" fill="#fff" />
                    <circle cx={x} cy={y} r="17" fill={HUES[i]} />
                    <text
                      x={x} y={y + 6} textAnchor="middle"
                      className="font-display"
                      style={{ fontSize: 17, fill: "#fff", fontWeight: 600 }}
                    >
                      {s.n}
                    </text>
                    <text
                      x={x} y={y + 44} textAnchor="middle"
                      className="font-display"
                      style={{ fontSize: 17, fill: "var(--color-ink)", letterSpacing: "0.02em" }}
                    >
                      {s.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* ------------------------------------------- descriptions ------ */}
          <ul className="mt-2 hidden gap-4 sm:grid sm:grid-cols-5">
            {admissionSteps.map((s, i) => (
              <li
                key={s.n}
                style={{ opacity: reached(i) ? 1 : 0.3, transition: "opacity 600ms var(--ease-soft)" }}
              >
                <p className="text-[0.84rem] leading-relaxed text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ul>

          {/* mobile: a simple vertical run, no path */}
          <ol className="mt-6 space-y-3 sm:hidden">
            {admissionSteps.map((s, i) => (
              <li key={s.n} className="flex gap-3" style={{ opacity: reached(i) ? 1 : 0.35, transition: "opacity 500ms" }}>
                <span
                  className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full font-display text-[0.82rem] text-white"
                  style={{ background: HUES[i] }}
                >
                  {s.n}
                </span>
                <span>
                  <span className="block font-display text-[1.02rem] text-ink">{s.label}</span>
                  <span className="block text-[0.88rem] leading-relaxed text-ink-soft">{s.body}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button onClick={open} breathe={drawn > 0.85}>
              Book a Visit <Arrow />
            </Button>
            <Button href={`tel:${school.phones[0].replace(/\s/g, "")}`} variant="secondary">
              Talk to Us
            </Button>
            <p className="w-full text-[0.88rem] text-ink-mute sm:w-auto sm:pl-2">
              Open-door policy · Free trial session · Visit on any working day
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
