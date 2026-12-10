"use client";

import { Arrow, Button } from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { useVisitDialog } from "@/components/ui/VisitDialog";
import { restAndGo, useSectionProgress } from "@/lib/hooks";
import { admissionSteps, school } from "@/lib/content";
import Eyebrow from "@/components/ui/Eyebrow";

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

type Pt = [number, number];

/**
 * A Catmull-Rom spline through the points, as cubic bezier segments.
 * Building the road *from* the milestone positions guarantees every marker
 * sits exactly on it — placing markers by eye over a hand-written curve is
 * what made the first version drift.
 */
function splineThrough(pts: Pt[]): [Pt, Pt, Pt, Pt][] {
  const segs: [Pt, Pt, Pt, Pt][] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    segs.push([
      p1,
      [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6],
      [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6],
      p2,
    ]);
  }
  return segs;
}

const ROAD = splineThrough(PTS);
const PATH_D =
  `M${PTS[0][0]} ${PTS[0][1]}` +
  ROAD.map(([, c1, c2, p2]) => ` C${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${p2[0]} ${p2[1]}`).join("");

/**
 * How far along the road each milestone sits, as a share of its whole length.
 * The trail is drawn by length, so the milestones have to be placed by length
 * too; going by their horizontal position lit them up before the trail arrived.
 */
const MARKS = (() => {
  const at = [0];
  let length = 0;
  for (const [a, b, c, d] of ROAD) {
    let px = a[0], py = a[1];
    for (let k = 1; k <= 48; k++) {
      const t = k / 48, u = 1 - t;
      const x = u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0];
      const y = u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1];
      length += Math.sqrt((x - px) ** 2 + (y - py) ** 2);
      px = x; py = y;
    }
    at.push(length);
  }
  return at.map((v) => v / length);
})();

/** Share of the scroll spent resting on each step before the trail moves on. */
const REST = 0.1;

export default function Admissions() {
  const [ref, progress] = useSectionProgress<HTMLDivElement>();
  const { open } = useVisitDialog();

  // The trail rests on each step, then draws on to the next one.
  const journey = restAndGo(progress, admissionSteps.length, REST); // 0 at step 1 … 4 at step 5
  const from = Math.min(admissionSteps.length - 1, Math.floor(journey));
  const to = Math.min(admissionSteps.length - 1, from + 1);
  const drawn = MARKS[from] + (MARKS[to] - MARKS[from]) * (journey - from);

  // A step is lit once the trail has arrived at it, and the latest one stands out.
  const reached = (i: number) => journey >= i - 0.03;
  const current = Math.floor(journey + 0.03);

  return (
    <section
      id="admissions"
      ref={ref}
      className="relative"
      style={{ height: `${admissionSteps.length * 40 + 90}vh` }}
    >
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden pt-14 sm:pt-0">
        <div
          className="absolute inset-0 -z-10"
          style={{ background: "linear-gradient(180deg, var(--color-sky-50) 0%, var(--color-cream) 55%, var(--color-yolk-50) 100%)" }}
        />

        <div className="mx-auto w-full max-w-7xl px-5 pt-16 sm:px-8">
          <Reveal className="max-w-[36rem]">
            <Eyebrow className="mb-3">Admissions</Eyebrow>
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
              <defs>
                {/* the trail takes each step's colour as it is reached */}
                <linearGradient id="admitTrail" gradientUnits="userSpaceOnUse" x1="70" y1="0" x2="1130" y2="0">
                  <stop offset="0" stopColor="var(--color-coral)" />
                  <stop offset="0.25" stopColor="var(--color-yolk)" />
                  <stop offset="0.5" stopColor="var(--color-sage)" />
                  <stop offset="0.75" stopColor="var(--color-sky)" />
                  <stop offset="1" stopColor="var(--color-lilac)" />
                </linearGradient>
              </defs>
              {/* the same sand road and painted trail as the Programs journey */}
              <path d={PATH_D} fill="none" stroke="#EBD6A8" strokeWidth="24" strokeLinecap="round" />
              <path d={PATH_D} fill="none" stroke="#FBEBCB" strokeWidth="19" strokeLinecap="round" />
              {/* pathLength={1} lets the dash be given as a share of the road, with nothing to measure */}
              <path
                d={PATH_D}
                pathLength={1}
                fill="none"
                stroke="url(#admitTrail)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray="1 1"
                strokeDashoffset={1 - drawn}
                style={{ transition: "stroke-dashoffset 200ms linear" }}
              />

              {admissionSteps.map((s, i) => {
                const [x, y] = PTS[i];
                const on = reached(i);
                return (
                  <g
                    key={s.n}
                    style={{
                      opacity: on ? 1 : 0.6,
                      transform: `translateY(${on ? 0 : 10}px)`,
                      transition: "opacity 600ms var(--ease-soft), transform 600ms var(--ease-soft)",
                    }}
                  >
                    {/* the marker the trail is resting on grows a little */}
                    <g
                      style={{
                        transform: `scale(${i === current ? 1.2 : 1})`,
                        transformBox: "fill-box",
                        transformOrigin: "center",
                        transition: "transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1)",
                      }}
                    >
                      <circle cx={x} cy={y} r="23" fill="#fff" />
                      <circle cx={x} cy={y} r="18" fill={HUES[i]} />
                      <text
                        x={x} y={y + 6} textAnchor="middle"
                        className="font-display"
                        style={{ fontSize: 17, fill: "var(--color-ink)", fontWeight: 600 }}
                      >
                        {s.n}
                      </text>
                    </g>
                    <text
                      x={x} y={y + 48} textAnchor="middle"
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
                style={{ opacity: reached(i) ? 1 : 0.55, transition: "opacity 600ms var(--ease-soft)" }}
              >
                <p className="text-[0.84rem] leading-relaxed text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ul>

          {/* mobile: a simple vertical run, no path */}
          <ol className="mt-6 space-y-3 sm:hidden">
            {admissionSteps.map((s, i) => (
              <li key={s.n} className="flex gap-3" style={{ opacity: reached(i) ? 1 : 0.55, transition: "opacity 500ms" }}>
                <span
                  className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full font-display text-[0.82rem] text-ink"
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
            <Button onClick={open}>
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
