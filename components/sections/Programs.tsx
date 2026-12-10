"use client";

import { Glyph } from "@/components/art/Icons";
import { BARK, Bush, Flower, Tree } from "@/components/art/Scenery";
import { WalkingKid } from "@/components/hero/kids";
import { useRef } from "react";
import { restAndGo, useSectionProgress } from "@/lib/hooks";
import { programs } from "@/lib/content";

const TONE: Record<string, { solid: string; wash: string; deep: string }> = {
  coral: { solid: "var(--color-coral)", wash: "var(--color-coral-50)", deep: "var(--color-coral-deep)" },
  yolk: { solid: "var(--color-yolk)", wash: "var(--color-yolk-50)", deep: "var(--color-yolk-deep)" },
  sage: { solid: "var(--color-sage)", wash: "var(--color-sage-50)", deep: "var(--color-sage-deep)" },
  sky: { solid: "var(--color-sky)", wash: "var(--color-sky-50)", deep: "var(--color-sky-deep)" },
};

/* ------------------------------------------------------------------ road */

/**
 * The road the child walks, as three cubic curves in the scene's 720×300
 * space. Everything that sits on the road (the stops, the child, the painted
 * trail) is placed by distance along it, so they can never drift apart.
 */
type Pt = [number, number];
const ROAD: [Pt, Pt, Pt, Pt][] = [
  [[24, 252], [110, 216], [170, 264], [250, 246]],
  [[250, 246], [330, 228], [380, 208], [450, 228]],
  [[450, 228], [520, 248], [590, 252], [696, 214]],
];
const ROAD_D = "M24 252C110 216 170 264 250 246S380 208 450 228S590 252 696 214";

/** Points along the road with their running distance, for even-speed lookups. */
const TRACK = (() => {
  const pts: { x: number; y: number; at: number }[] = [];
  let at = 0;
  for (const [a, b, c, d] of ROAD) {
    for (let k = pts.length ? 1 : 0; k <= 48; k++) {
      const t = k / 48, u = 1 - t;
      const x = u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0];
      const y = u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1];
      const prev = pts[pts.length - 1];
      // sqrt rather than hypot: it gives the same answer in every engine,
      // which keeps the server and browser renders identical.
      if (prev) at += Math.sqrt((x - prev.x) ** 2 + (y - prev.y) ** 2);
      pts.push({ x, y, at });
    }
  }
  return { pts, length: at };
})();

/** The point a given share (0..1) of the way along the road. */
function roadAt(share: number) {
  const want = Math.max(0, Math.min(1, share)) * TRACK.length;
  let k = 1;
  while (k < TRACK.pts.length - 1 && TRACK.pts[k].at < want) k++;
  const a = TRACK.pts[k - 1], b = TRACK.pts[k];
  const f = b.at === a.at ? 0 : (want - a.at) / (b.at - a.at);
  return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f };
}

/** The visible slice of the scene: a strip of sky above the road, a strip of grass below. */
const VIEW = { top: -40, height: 350 };

/** Each stop's prop stands this far along from its marker, so the child arrives beside it, not on it. */
const PROP_DX = 50;

/** The four stops sit at even distances, with a little road spare at each end. */
const FIRST = 0.07;
const LAST = 0.84;
const stopShare = (k: number) => FIRST + (k / (programs.length - 1)) * (LAST - FIRST);
const STOPS = programs.map((_, k) => roadAt(stopShare(k)));

/**
 * How the scroll through the section is shared out. The child stands at each
 * stop for a while (REST), then walks to the next (WALK), so every program
 * gets a still moment on screen instead of the child drifting straight past.
 */
const REST = 0.13;
const WALK = (1 - REST * programs.length) / (programs.length - 1);

/* ----------------------------------------------------------------- stops */

/** What is waiting at each stop. Drawn around the spot where it meets the grass. */
function StopProp({ index }: { index: number }) {
  const letter = { fontSize: 16, fontWeight: 600, fill: "#fff", textAnchor: "middle" as const, style: { fontFamily: "var(--font-display)" } };

  if (index === 0) {
    // Playgroup: blocks and a ball
    return (
      <>
        <rect x="-32" y="-24" width="24" height="24" rx="6" fill="var(--color-coral)" />
        <rect x="-6" y="-24" width="24" height="24" rx="6" fill="var(--color-yolk)" />
        <rect x="-19" y="-48" width="24" height="24" rx="6" fill="var(--color-sky)" />
        <circle cx="33" cy="-11" r="11" fill="var(--color-lilac)" />
        <path d="M22-11h22" stroke="#fff" strokeWidth="3" opacity="0.85" />
      </>
    );
  }
  if (index === 1) {
    // Nursery: an easel with a painting on it
    return (
      <>
        <path d="M-20 0-8-60M20 0 8-60M0-26V0" stroke={BARK} strokeWidth="4" strokeLinecap="round" />
        <rect x="-25" y="-68" width="50" height="42" rx="5" fill="#fff" stroke="#F1DFC2" strokeWidth="2.5" />
        <circle cx="-10" cy="-54" r="7" fill="var(--color-yolk)" />
        <path d="M-18-36q9-12 18-4t18-8" stroke="var(--color-coral)" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M4-58q8-5 13 2" stroke="var(--color-sky)" strokeWidth="4" strokeLinecap="round" fill="none" />
        <rect x="28" y="-13" width="12" height="13" rx="3" fill="var(--color-sky)" />
        <rect x="42" y="-10" width="11" height="10" rx="3" fill="var(--color-coral)" />
      </>
    );
  }
  if (index === 2) {
    // Jr. KG: letter and number blocks
    return (
      <>
        <rect x="-37" y="-24" width="24" height="24" rx="6" fill="var(--color-sage-deep)" />
        <rect x="-12" y="-24" width="24" height="24" rx="6" fill="var(--color-coral)" />
        <rect x="13" y="-24" width="24" height="24" rx="6" fill="var(--color-sky-deep)" />
        <rect x="-24" y="-48" width="24" height="24" rx="6" fill="var(--color-yolk-deep)" />
        <rect x="1" y="-48" width="24" height="24" rx="6" fill="var(--color-lilac-deep)" />
        <text x="-25" y="-6.5" {...letter}>A</text>
        <text x="0" y="-6.5" {...letter}>B</text>
        <text x="25" y="-6.5" {...letter}>C</text>
        <text x="-12" y="-30.5" {...letter}>1</text>
        <text x="13" y="-30.5" {...letter}>2</text>
      </>
    );
  }
  // Sr. KG: big school, waiting at the end of the road
  return (
    <>
      <rect x="-34" y="-42" width="68" height="42" rx="6" fill="#FFF7E8" stroke="#F1DFC2" strokeWidth="2" />
      <path d="M-43-40 0-70l43 30Z" fill="#F8775A" />
      <path d="M-39-41h78" stroke="#FFC4B1" strokeWidth="4" strokeLinecap="round" />
      <path d="M-9 0v-19a9 9 0 0 1 18 0V0Z" fill="var(--color-sky)" stroke="var(--color-sky-deep)" strokeWidth="2" />
      <rect x="-28" y="-33" width="13" height="13" rx="3" fill="var(--color-yolk)" stroke="#F2B632" strokeWidth="1.5" />
      <rect x="15" y="-33" width="13" height="13" rx="3" fill="var(--color-yolk)" stroke="#F2B632" strokeWidth="1.5" />
      <path d="M0-70v-20" stroke={BARK} strokeWidth="3" strokeLinecap="round" />
      <path d="M1-89q18 4 0 13Z" fill="var(--color-yolk)" />
    </>
  );
}

/* --------------------------------------------------------------- section */

export default function Programs() {
  const [ref, progress] = useSectionProgress<HTMLDivElement>();
  const journey = restAndGo(progress, programs.length, REST); // 0 at Playgroup … 3 at Sr. KG

  // The program on show is the last stop the child actually reached. It only
  // changes on arrival, in either direction, never halfway along the road.
  const stood = useRef(0);
  const nearest = Math.round(journey);
  if (Math.abs(journey - nearest) < 0.04 || Math.abs(journey - stood.current) > 1) {
    stood.current = nearest;
  }
  const active = stood.current;
  const p = programs[active];
  const tone = TONE[p.tone];

  // Where the child is on the road, and how far the trail is painted.
  const share = FIRST + (journey / (programs.length - 1)) * (LAST - FIRST);
  const here = roadAt(share);
  const walked = (share - FIRST) * TRACK.length;
  // Legs move with the scroll, not on a loop, and come together at each stop.
  const between = journey - Math.floor(journey);
  const stride = Math.sin(walked * 0.3) * Math.sin(Math.PI * between) * 26;
  const height = 0.56 + (journey / (programs.length - 1)) * 0.3; // four years of growing

  /** Scroll so that stop `k` is the one in view. */
  const goTo = (k: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    // aim for the middle of that stop's rest, so a little scrolling either way keeps it
    window.scrollTo({ top: top + (k * (REST + WALK) + REST / 2) * travel, behavior: "smooth" });
  };

  return (
    <section id="programs" ref={ref} className="relative" style={{ height: `${programs.length * 55 + 90}vh` }}>
      {/* On phones the bottom padding keeps the picture clear of the sticky "Book a Visit" bar. */}
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pb-20 pt-16 sm:pt-0 lg:pb-0">
        <div
          className="absolute inset-0 -z-10 transition-colors duration-[900ms]"
          style={{ background: `linear-gradient(178deg, var(--color-cream) 0%, ${tone.wash} 100%)` }}
        />

        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          {/* --------------------------------------------------- header */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-[0.875rem] font-medium tracking-[0.01em] text-ink-mute">
                Programs
              </p>
              <h2 className="text-title text-ink">
                Four years,
                <br />
                <span className="transition-colors duration-700" style={{ color: tone.deep }}>one long adventure.</span>
              </h2>
            </div>
            <p className="hidden max-w-[34ch] text-[0.97rem] leading-relaxed text-ink-soft sm:block">
              Every program builds on the one before it — from a first morning away
              from home to walking confidently into Grade 1.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:mt-9 sm:gap-6 lg:grid-cols-[minmax(0,400px)_1fr] lg:items-end">
            {/* ---------------------------------------------- detail card */}
            <div
              key={p.id}
              className="flex flex-col rounded-[1.75rem] bg-white p-5 lift-md sm:p-7"
              style={{ animation: "prog-in 620ms var(--ease-soft) both" }}
            >
              <div className="flex items-center gap-3">
                <span className="rounded-full px-3 py-1 font-display text-[0.9rem] text-ink" style={{ background: tone.solid }}>
                  {p.age}
                </span>
                <span className="font-display text-[0.95rem] tracking-[0.01em]" style={{ color: tone.deep }}>
                  {p.verb}
                </span>
                <span className="ml-auto font-display text-[0.9rem] text-ink-mute">
                  {active + 1} of {programs.length}
                </span>
              </div>
              <h3 className="mt-3 font-display text-[2.1rem] leading-none text-ink">{p.name}</h3>
              <p className="mt-3 text-[0.97rem] leading-relaxed text-ink-soft">{p.body}</p>
              {/* Short phones drop the checklist so the card and the picture both fit. */}
              <ul className="mt-4 grid gap-x-3 gap-y-2 sm:mt-5 sm:grid-cols-2 max-lg:[@media(max-height:720px)]:hidden">
                {p.milestones.map((m) => (
                  <li key={m} className="flex items-start gap-2 text-[0.88rem] text-ink-soft">
                    <span className="mt-[3px] shrink-0" style={{ color: tone.deep }}>
                      {Glyph.star({ className: "h-3.5 w-3.5" })}
                    </span>
                    {m}
                  </li>
                ))}
              </ul>
            </div>

            {/* -------------------------------------------- the journey */}
            {/* The frame keeps the picture's own proportions, so the labels laid
                over it stay on their stops. Stacked under the card it is capped
                by screen height so the whole step still fits in one view. */}
            <div
              className="relative mx-auto aspect-[72/35] w-full max-w-[calc(34svh*72/35)] overflow-hidden rounded-[1.75rem] lift-md lg:max-w-none"
              style={{ background: "linear-gradient(180deg, #B5E3FB 0%, #DDF2FE 55%, #F6FBFF 100%)" }}
            >
              <svg viewBox={`0 ${VIEW.top} 720 ${VIEW.height}`} className="block h-full w-full" aria-hidden="true">
                <defs>
                  {/* the trail takes each program's colour as the child reaches it */}
                  <linearGradient id="trail" gradientUnits="userSpaceOnUse" x1="24" y1="0" x2="696" y2="0">
                    <stop offset="0" stopColor="var(--color-coral)" />
                    <stop offset="0.36" stopColor="var(--color-yolk)" />
                    <stop offset="0.66" stopColor="var(--color-sage)" />
                    <stop offset="1" stopColor="var(--color-sky)" />
                  </linearGradient>
                </defs>

                {/* sky */}
                <g>
                  <circle cx="640" cy="54" r="46" fill="#FFE38A" opacity="0.45" />
                  <circle cx="640" cy="54" r="24" fill="#FFDE8A" />
                  {[[118, 58, 1], [392, 40, 0.8], [520, 96, 0.65]].map(([cx, cy, s], k) => (
                    <g key={k} transform={`translate(${cx} ${cy}) scale(${s})`}>
                      <g className="animate-bob" style={{ animationDuration: `${7 + k * 2}s` }}>
                        <path d="M0 26c-11 0-20-8-20-18S-11-10 0-10c3-11 13-19 25-19 13 0 24 9 26 21 12 1 21 10 21 21 0 12-10 21-22 21H0Z" fill="#fff" />
                      </g>
                    </g>
                  ))}
                </g>

                {/* land */}
                <path d="M0 168q170-52 360-24t360-18V320H0Z" fill="#D9F3C5" />
                <Tree x={30} y={190} s={0.55} delay={0.2} />
                <Tree x={190} y={176} s={0.48} hue="#93D67C" delay={1} />
                <Tree x={372} y={166} s={0.5} delay={1.6} />
                <Tree x={548} y={176} s={0.46} hue="#93D67C" delay={0.7} />
                <Tree x={704} y={170} s={0.55} delay={1.3} />
                <path d="M0 204q200-44 400-18t320-22V320H0Z" fill="#B8E89D" />
                <path d="M0 262q190-22 380-6t340-14V320H0Z" fill="#A2DE84" />

                {/* road, then the painted trail up to where the child is */}
                <path d={ROAD_D} fill="none" stroke="#EBD6A8" strokeWidth="30" strokeLinecap="round" />
                <path d={ROAD_D} fill="none" stroke="#FBEBCB" strokeWidth="25" strokeLinecap="round" />
                <path
                  d={ROAD_D}
                  pathLength={1}
                  fill="none"
                  stroke="url(#trail)"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray="1 1"
                  strokeDashoffset={1 - share}
                  style={{ transition: "stroke-dashoffset 200ms linear" }}
                />

                {/* stops */}
                {programs.map((pr, k) => {
                  const at = STOPS[k];
                  const on = k === active;
                  const reached = k <= active;
                  return (
                    <g key={pr.id} transform={`translate(${at.x.toFixed(1)} ${at.y.toFixed(1)})`}>
                      {/* a patch of light behind whichever stop is current */}
                      <circle
                        cx={PROP_DX} cy="-48" r="46" fill="#fff"
                        style={{ opacity: on ? 0.6 : 0, transition: "opacity 600ms ease" }}
                      />
                      <g transform={`translate(${PROP_DX} -17)`}>
                        {/* transform-box: fill-box makes the prop grow from its own
                            base; without it SVG scales about the whole picture. */}
                        <g
                          style={{
                            transform: on ? "scale(1.16)" : "scale(0.94)",
                            transformBox: "fill-box",
                            transformOrigin: "50% 100%",
                            transition: "transform 700ms cubic-bezier(0.34, 1.56, 0.64, 1)",
                          }}
                        >
                          <StopProp index={k} />
                        </g>
                      </g>
                      <circle
                        r="7.5"
                        fill={reached ? TONE[pr.tone].solid : "#fff"}
                        stroke={reached ? "#fff" : "#E3C98F"}
                        strokeWidth="3"
                        style={{ transition: "fill 500ms ease, stroke 500ms ease" }}
                      />
                    </g>
                  );
                })}

                {/* the child, on the road */}
                <g style={{ transform: `translate(${here.x.toFixed(1)}px, ${here.y.toFixed(1)}px)`, transition: "transform 200ms linear" }}>
                  <g style={{ transform: `scale(${height.toFixed(3)})`, transition: "transform 300ms linear" }}>
                    <WalkingKid
                      skin="#F0C49B" hair="#5B3A2E" cut="short"
                      top={tone.solid} bottom="#3D6FB8"
                      stride={stride} pack={active === programs.length - 1} joy
                    />
                  </g>
                </g>

                {/* foreground */}
                <Bush x={8} y={316} s={0.7} />
                <Bush x={712} y={316} s={0.7} />
                <Flower x={178} y={302} kind="daisy" delay={0} s={0.55} />
                <Flower x={356} y={304} kind="buttercup" delay={0.6} s={0.55} />
                <Flower x={560} y={302} kind="daisy" delay={1.2} s={0.55} />
              </svg>

              {/* Stop names are real buttons over the picture: readable at any
                  size, and pressing one scrolls the journey to that program. */}
              {programs.map((pr, k) => {
                const at = STOPS[k];
                const on = k === active;
                return (
                  <button
                    key={pr.id}
                    type="button"
                    onClick={() => goTo(k)}
                    aria-current={on ? "step" : undefined}
                    className="stop-label absolute -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-0.5 font-display text-[0.68rem] leading-[1.5] ring-1 transition-[background-color,color,box-shadow] duration-500 sm:px-3 sm:py-1 sm:text-[0.9rem]"
                    style={{
                      left: `${(at.x / 720) * 100}%`,
                      top: `${((at.y - VIEW.top + 19) / VIEW.height) * 100}%`,
                      background: on ? TONE[pr.tone].solid : "rgba(255,255,255,0.94)",
                      color: on ? "var(--color-ink)" : "var(--color-ink-soft)",
                      ["--tw-ring-color" as string]: on ? "transparent" : "var(--color-hairline)",
                    }}
                  >
                    {pr.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes prog-in {
          from { opacity: 0; transform: translate3d(0, 18px, 0); }
          to   { opacity: 1; transform: none; }
        }
      `}</style>
    </section>
  );
}
