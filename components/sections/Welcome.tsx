"use client";

import { Glyph } from "@/components/art/Icons";
import { Cloud, Flower, Schoolhouse, Tree } from "@/components/art/Scenery";
import Eyebrow from "@/components/ui/Eyebrow";
import { useEffect, useState } from "react";
import { useSectionProgress, stepFrom } from "@/lib/hooks";
import { philosophy } from "@/lib/content";

const TONE: Record<string, { bg: string; fg: string; ring: string }> = {
  coral: { bg: "var(--color-coral-50)", fg: "var(--color-coral-deep)", ring: "var(--color-coral)" },
  sage: { bg: "var(--color-sage-50)", fg: "var(--color-sage-deep)", ring: "var(--color-sage)" },
  lilac: { bg: "#ECE4FE", fg: "var(--color-lilac-deep)", ring: "var(--color-lilac)" },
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
            <Eyebrow>Welcome to Tiny Troves</Eyebrow>
            <h2 className="text-title text-ink">
              A second home for
              <br />
              <span className="italic text-coral-deep">little explorers.</span>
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
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border bg-white/80 px-3.5 py-1.5 font-display text-[0.9rem] transition-colors duration-200"
                    style={{
                      borderColor: i === active ? TONE[p.tone].ring : "var(--color-hairline)",
                      background: i === active ? TONE[p.tone].ring : undefined,
                      color: i === active ? "var(--color-ink)" : "var(--color-ink-soft)",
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
                  <linearGradient id="welcomeSky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#B5E3FB" />
                    <stop offset="0.6" stopColor="#E9F6FE" />
                  </linearGradient>
                </defs>

                {/* the same morning as the hero, seen through a round window */}
                <g clipPath="url(#welcomeWindow)">
                  <rect x="34" y="34" width="132" height="132" fill="url(#welcomeSky)" />
                  <circle cx="142" cy="62" r="17" fill="#FFE38A" opacity="0.5" />
                  <circle cx="142" cy="62" r="9" fill="#FFDE8A" />
                  <g style={{ animation: "drift-x 40s linear infinite" }}>
                    <Cloud x={20} y={64} s={0.4} />
                  </g>

                  <path d="M34 120q34-12 66-3t66-7v56H34Z" fill="#D9F3C5" />
                  <Tree x={150} y={133} s={0.3} delay={0.4} />
                  <Tree x={48} y={130} s={0.24} hue="#93D67C" delay={1.1} />
                  <path d="M34 134q32-8 66-1t66-5v38H34Z" fill="#B3E697" />
                  <Schoolhouse x={96} y={142} s={0.235} />
                  <path d="M34 150q32-6 66-1t66-4v21H34Z" fill="#9FDD82" />
                  <path d="M89 142c-1 8 9 10 5 24h18c-4-10 4-16 3-24Z" fill="#FBEBCB" />
                  <Flower x={60} y={163} kind="daisy" delay={0} s={0.28} />
                  <Flower x={138} y={162} kind="buttercup" delay={0.6} s={0.28} />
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
