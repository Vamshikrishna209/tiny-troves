"use client";

import { Glyph } from "@/components/art/Icons";
import { useEffect, useState } from "react";
import { useSectionProgress, stepFrom } from "@/lib/hooks";
import { philosophy } from "@/lib/content";

const TONE: Record<string, { bg: string; fg: string; ring: string }> = {
  coral: { bg: "var(--color-coral-50)", fg: "var(--color-coral-deep)", ring: "var(--color-coral)" },
  sage: { bg: "var(--color-sage-50)", fg: "var(--color-sage-deep)", ring: "var(--color-sage)" },
  lilac: { bg: "#F1ECFB", fg: "var(--color-lilac-deep)", ring: "var(--color-lilac)" },
  sky: { bg: "var(--color-sky-50)", fg: "var(--color-sky-deep)", ring: "var(--color-sky)" },
  yolk: { bg: "var(--color-yolk-50)", fg: "var(--color-yolk-deep)", ring: "var(--color-yolk)" },
};

export default function Welcome() {
  const [ref, progress] = useSectionProgress<HTMLDivElement>();
  const scrollStep = stepFrom(progress, philosophy.length);
  // A click overrides the scroll-driven step until the reader scrolls on to the next one.
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => setPicked(null), [scrollStep]);
  const active = picked ?? scrollStep;
  const current = philosophy[active];
  const tone = TONE[current.tone];

  return (
    <section id="welcome" ref={ref} className="relative" style={{ height: `${philosophy.length * 46 + 90}vh` }}>
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden pt-16 sm:pt-0">
        {/* tone wash that shifts with the active idea */}
        <div
          className="absolute inset-0 -z-10 transition-colors duration-[900ms]"
          style={{ background: `radial-gradient(120% 90% at 78% 42%, ${tone.bg} 0%, var(--color-cream) 62%)` }}
        />

        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_minmax(0,520px)] lg:gap-16">
          {/* ------------------------------------------------------ copy */}
          <div className="order-2 lg:order-1">
            <p className="mb-4 text-[0.875rem] font-medium tracking-[0.01em] text-ink-mute">
              Welcome to Tiny Troves
            </p>
            <h2 className="text-title text-ink">
              A second home for
              <br />
              <span className=" text-coral-deep">little explorers.</span>
            </h2>
            <p className="text-lede mt-5 max-w-[48ch] text-ink-soft">
              More than a play school. A place where the day is built around what a
              child is curious about — and where five simple ideas shape everything
              we do.
            </p>

            {/* the active idea */}
            <div className="mt-9 min-h-[190px]">
              <div key={current.key} style={{ animation: "idea-in 620ms var(--ease-soft) both" }}>
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-11 w-11 place-items-center rounded-2xl"
                    style={{ background: tone.ring, color: "#fff" }}
                  >
                    {Glyph[current.icon]({ className: "h-6 w-6" })}
                  </span>
                  <span
                    className="font-display text-[1.7rem] leading-none"
                    style={{ color: tone.fg }}
                  >
                    {current.label}
                  </span>
                </div>
                <p className="mt-4 max-w-[42ch] font-display text-[1.35rem] leading-snug text-ink">
                  {current.line}
                </p>
                <p className="mt-3 max-w-[46ch] text-[0.97rem] leading-relaxed text-ink-soft">
                  {current.body}
                </p>
              </div>
            </div>

            {/* step rail */}
            <ol className="mt-8 flex flex-wrap gap-2" aria-label="Our philosophy">
              {philosophy.map((p, i) => (
                <li key={p.key}>
                  <button
                    type="button"
                    onClick={() => setPicked(i)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.82rem] font-medium transition-colors duration-200"
                    style={{
                      borderColor: i === active ? TONE[p.tone].ring : "var(--color-hairline)",
                      background: i === active ? TONE[p.tone].ring : "transparent",
                      color: i === active ? "#fff" : "var(--color-ink-mute)",
                    }}
                    aria-current={i === active ? "step" : undefined}
                  >
                    {p.label}
                  </button>
                </li>
              ))}
            </ol>
          </div>

          {/* ----------------------------------------------------- stage */}
          <div className="order-1 lg:order-2">
            <div className="relative mx-auto aspect-square w-full max-w-[min(80vw,460px)]">
              {/* soft organic backdrop behind the scene window */}
              <div
                className="absolute inset-[4%] blob-a transition-colors duration-[900ms]"
                style={{ background: tone.bg }}
              />

              {/* the school, drawn inside a round scene window so nothing has hard edges */}
              <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <defs>
                  <clipPath id="welcomeWindow">
                    <circle cx="100" cy="100" r="66" />
                  </clipPath>
                </defs>

                <circle cx="100" cy="100" r="66" fill="#fff" />

                <g clipPath="url(#welcomeWindow)">
                  {/* sky + ground, both safely clipped to the circle */}
                  <rect x="34" y="34" width="132" height="132" fill="var(--color-sky-50)" />
                  <path d="M34 122q34-10 66-2t66-6v52H34Z" fill="var(--color-sage)" opacity="0.42" />
                  <path d="M34 140q32-8 66-1t66-5v32H34Z" fill="var(--color-sage)" opacity="0.72" />

                  {/* a tree, so the scene has depth */}
                  <g transform="translate(150 138)">
                    <path d="M-2.5 0v-20h5V0Z" fill="#A9805A" />
                    <g className="animate-sway" style={{ transformOrigin: "0px -18px" }}>
                      <circle cx="0" cy="-27" r="13" fill="var(--color-sage)" />
                      <circle cx="-8" cy="-20" r="9" fill="#96BE90" />
                    </g>
                  </g>

                  {/* the school itself */}
                  <g transform="translate(94 140)">
                    <rect x="-38" y="-44" width="76" height="46" rx="7" fill="var(--color-paper)" stroke="var(--color-hairline)" strokeWidth="1.6" />
                    <path d="M-46-44 0-72l46 28Z" fill="var(--color-coral)" />
                    <rect x="-27" y="-33" width="17" height="17" rx="4" fill="var(--color-yolk)" />
                    <rect x="10" y="-33" width="17" height="17" rx="4" fill="var(--color-yolk)" />
                    <path d="M-9 2v-16a9 9 0 0 1 18 0V2Z" fill="var(--color-sky)" />
                    <circle cx="5.5" cy="-5" r="1.5" fill="var(--color-yolk-deep)" />
                    {/* flag */}
                    <path d="M0-72v-9" stroke="#A9805A" strokeWidth="1.8" strokeLinecap="round" />
                    <path d="M1-80q9 2 0 6Z" fill="var(--color-yolk)" className="animate-sway" style={{ transformOrigin: "1px -77px" }} />
                  </g>

                  {/* a cloud drifting through the window */}
                  <g style={{ animation: "drift-x 40s linear infinite" }}>
                    <g transform="translate(20 62) scale(0.42)">
                      <path d="M0 26c-11 0-20-8-20-18S-11-10 0-10c3-11 13-19 25-19 13 0 24 9 26 21 12 1 21 10 21 21 0 12-10 21-22 21H0Z" fill="#fff" opacity="0.95" />
                    </g>
                  </g>
                </g>

                {/* window rim */}
                <circle cx="100" cy="100" r="66" fill="none" stroke="#fff" strokeWidth="5" />
              </svg>

              {/* orbiting objects — one per idea */}
              {philosophy.map((p, i) => {
                const angle = (i / philosophy.length) * Math.PI * 2 - Math.PI / 2;
                const R = 45;
                const x = 50 + Math.cos(angle) * R;
                const y = 50 + Math.sin(angle) * R;
                const on = i === active;
                const t = TONE[p.tone];
                return (
                  <button
                    type="button"
                    key={p.key}
                    onClick={() => setPicked(i)}
                    aria-label={p.label}
                    aria-pressed={on}
                    className="absolute grid cursor-pointer place-items-center rounded-[1.4rem] transition-[width,height,transform,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      width: on ? 78 : 62,
                      height: on ? 78 : 62,
                      transform: `translate(-50%, -50%) scale(${on ? 1 : 0.94})`,
                      color: on ? "#fff" : t.fg,
                      background: on ? t.ring : t.bg,
                      // Inactive tiles keep a tinted ring so they never read as washed out.
                      boxShadow: on
                        ? "0 14px 32px -10px rgba(120,92,52,0.4)"
                        : `0 4px 14px -6px rgba(120,92,52,0.26), inset 0 0 0 2px #fff`,
                      zIndex: on ? 3 : 2,
                    }}
                  >
                    {Glyph[p.icon]({ className: on ? "h-8 w-8" : "h-6 w-6" })}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes idea-in {
          from { opacity: 0; transform: translate3d(0, 14px, 0); }
          to   { opacity: 1; transform: none; }
        }
      `}</style>
    </section>
  );
}
