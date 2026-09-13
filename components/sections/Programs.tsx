"use client";

import { Glyph } from "@/components/art/Icons";
import { useSectionProgress } from "@/lib/hooks";
import { frame } from "@/lib/color";
import { programs } from "@/lib/content";

const TONE: Record<string, { solid: string; wash: string; deep: string }> = {
  coral: { solid: "var(--color-coral)", wash: "var(--color-coral-50)", deep: "var(--color-coral-deep)" },
  yolk: { solid: "var(--color-yolk)", wash: "var(--color-yolk-50)", deep: "var(--color-yolk-deep)" },
  sage: { solid: "var(--color-sage)", wash: "var(--color-sage-50)", deep: "var(--color-sage-deep)" },
  sky: { solid: "var(--color-sky)", wash: "var(--color-sky-50)", deep: "var(--color-sky-deep)" },
};

/** Each station gets its own props, so the child visibly moves through different worlds. */
function Station({ index, on }: { index: number; on: boolean }) {
  const style = {
    opacity: on ? 1 : 0.32,
    transform: on ? "scale(1)" : "scale(0.86)",
    transition: "opacity 700ms var(--ease-soft), transform 700ms var(--ease-swing)",
    transformOrigin: "bottom center",
  } as const;

  return (
    <g style={style}>
      {index === 0 && (
        <g>
          <rect x="-26" y="-22" width="22" height="22" rx="5" fill="var(--color-coral)" />
          <rect x="-2" y="-22" width="22" height="22" rx="5" fill="var(--color-yolk)" />
          <rect x="-14" y="-44" width="22" height="22" rx="5" fill="var(--color-sky)" />
        </g>
      )}
      {index === 1 && (
        <g>
          <path d="M-22 0v-40a10 10 0 0 1 20 0V0Z" fill="var(--color-yolk)" />
          <path d="M-22-40h20l-10-14Z" fill="var(--color-coral)" />
          <circle cx="14" cy="-14" r="13" fill="var(--color-lilac)" opacity="0.85" />
          <circle cx="20" cy="-30" r="8" fill="var(--color-sage)" opacity="0.8" />
        </g>
      )}
      {index === 2 && (
        <g>
          <rect x="-28" y="-14" width="56" height="14" rx="3" fill="var(--color-sage-deep)" />
          <rect x="-24" y="-30" width="14" height="17" rx="2.5" fill="var(--color-coral)" />
          <rect x="-8" y="-34" width="14" height="21" rx="2.5" fill="var(--color-sky)" />
          <rect x="8" y="-27" width="14" height="14" rx="2.5" fill="var(--color-yolk)" />
        </g>
      )}
      {index === 3 && (
        <g>
          <path d="M-24 0v-46h48V0Z" fill="var(--color-cream)" stroke="var(--color-hairline)" strokeWidth="2.5" />
          <path d="M-14-34h28M-14-25h28M-14-16h18" stroke="var(--color-sky-deep)" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
          <path d="m0-62 3.4 7 7.6 1-5.5 5.4 1.3 7.6L0-44l-6.8 4 1.3-7.6L-11-53l7.6-1L0-62Z" fill="var(--color-yolk)" />
        </g>
      )}
    </g>
  );
}

export default function Programs() {
  const [ref, progress] = useSectionProgress<HTMLDivElement>();
  const [i, t] = frame(progress, programs.length);
  const active = Math.round(i + t);
  const p = programs[active];
  const tone = TONE[p.tone];

  // Child's position along the path, continuous so the walk reads as one journey.
  const walk = ((i + t) / (programs.length - 1)) * 100;

  return (
    <section id="programs" ref={ref} className="relative" style={{ height: `${programs.length * 55 + 90}vh` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-16 sm:pt-0">
        <div
          className="absolute inset-0 -z-10 transition-colors duration-[900ms]"
          style={{ background: `linear-gradient(178deg, var(--color-cream) 0%, ${tone.wash} 100%)` }}
        />

        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          {/* --------------------------------------------------- header */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">
                Programs
              </p>
              <h2 className="text-title text-ink">
                Four years,
                <br />
                <span className="italic" style={{ color: tone.deep }}>one long adventure.</span>
              </h2>
            </div>
            <p className="hidden max-w-[34ch] text-[0.97rem] leading-relaxed text-ink-soft sm:block">
              Every program builds on the one before it — from a first morning away
              from home to walking confidently into Grade 1.
            </p>
          </div>

          {/* ------------------------------------------------ detail card */}
          <div className="mt-6 grid gap-5 sm:mt-9 sm:gap-6 lg:grid-cols-[minmax(0,420px)_1fr] lg:items-end">
            <div
              key={p.id}
              className="rounded-[1.75rem] border border-white/70 bg-white/80 p-6 backdrop-blur-sm lift-md sm:p-7"
              style={{ animation: "prog-in 620ms var(--ease-soft) both" }}
            >
              <div className="flex items-center gap-3">
                <span className="rounded-full px-3 py-1 text-[0.78rem] font-semibold text-white" style={{ background: tone.solid }}>
                  {p.age}
                </span>
                <span className="font-display text-[0.95rem] uppercase tracking-[0.14em]" style={{ color: tone.deep }}>
                  {p.verb}
                </span>
              </div>
              <h3 className="mt-3 font-display text-[2.1rem] leading-none text-ink">{p.name}</h3>
              <p className="mt-3 text-[0.97rem] leading-relaxed text-ink-soft">{p.body}</p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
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
            <div className="relative">
              <svg viewBox="0 0 720 240" className="w-full" aria-hidden="true">
                {/* winding path */}
                <path
                  d="M40 196q140-34 300 0t340-22"
                  fill="none"
                  stroke="var(--color-sand)"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <path
                  d="M40 196q140-34 300 0t340-22"
                  fill="none"
                  stroke={tone.solid}
                  strokeWidth="16"
                  strokeLinecap="round"
                  strokeDasharray="760"
                  strokeDashoffset={760 - (walk / 100) * 760}
                  style={{ transition: "stroke-dashoffset 220ms linear, stroke 900ms ease" }}
                  opacity="0.5"
                />

                {/* stations */}
                {programs.map((pr, k) => {
                  const x = 90 + k * 180;
                  return (
                    <g key={pr.id} transform={`translate(${x} 186)`}>
                      <Station index={k} on={k === active} />
                      <circle cx="0" cy="12" r="5" fill={k <= active ? TONE[pr.tone].deep : "var(--color-hairline)"}
                        style={{ transition: "fill 600ms ease" }} />
                      <text x="0" y="36" textAnchor="middle"
                        className="font-display"
                        style={{ fontSize: 15, fill: k === active ? "var(--color-ink)" : "var(--color-ink-mute)", transition: "fill 600ms ease" }}>
                        {pr.name}
                      </text>
                    </g>
                  );
                })}

                {/* the child, walking the path */}
                <g
                  style={{
                    transform: `translate(${90 + (walk / 100) * 540}px, 186px)`,
                    transition: "transform 200ms linear",
                  }}
                >
                  <g className="animate-bob" style={{ animationDuration: "1.6s" }}>
                    <path d="M-8 0v-16h16V0Z" fill={tone.deep} opacity="0.75" />
                    <rect x="-10" y="-30" width="20" height="18" rx="8" fill={tone.solid} />
                    <circle cx="0" cy="-40" r="10" fill="#F0C49B" />
                    <path d="M-10-42a10 10 0 0 1 20 0q-5-5-10-2-5-3-10 2Z" fill="#4A342A" />
                    <circle cx="-3.4" cy="-40" r="1.4" fill="var(--color-ink)" />
                    <circle cx="3.4" cy="-40" r="1.4" fill="var(--color-ink)" />
                    <path d="M-3-36q3 2.6 6 0" stroke="var(--color-ink)" strokeWidth="1.3" strokeLinecap="round" fill="none" />
                  </g>
                </g>
              </svg>
            </div>
          </div>

          {/* ---------------------------------------------------- rail */}
          <ol className="mt-7 flex gap-2" aria-label="Programs">
            {programs.map((pr, k) => (
              <li key={pr.id} className="flex-1">
                <span className="block h-1.5 rounded-full transition-all duration-500"
                  style={{ background: k <= active ? TONE[pr.tone].solid : "var(--color-hairline)" }} />
              </li>
            ))}
          </ol>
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
