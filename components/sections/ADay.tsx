"use client";

import { useSectionProgress } from "@/lib/hooks";
import { frame, mixHex } from "@/lib/color";
import { daySteps } from "@/lib/content";
import { Bush, Flower, Schoolhouse, Tree } from "@/components/art/Scenery";
import { KneelingKid, ReadingKid, SittingKid } from "@/components/hero/kids";
import Eyebrow from "@/components/ui/Eyebrow";

export default function ADay() {
  const [ref, progress] = useSectionProgress<HTMLDivElement>();
  const [i, t] = frame(progress, daySteps.length);
  const a = daySteps[i];
  const b = daySteps[Math.min(i + 1, daySteps.length - 1)];

  const top = mixHex(a.sky[0], b.sky[0], t);
  const bottom = mixHex(a.sky[1], b.sky[1], t);
  const sun = a.sun + (b.sun - a.sun) * t;

  // Sun travels a shallow arc across the sky.
  const sunX = 6 + sun * 88;
  const sunY = 30 - Math.sin(sun * Math.PI) * 20;
  const active = Math.round(i + t);

  return (
    <section ref={ref} className="relative" style={{ height: `${daySteps.length * 50 + 90}vh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* ------------------------------------------------------- sky */}
        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${top} 0%, ${bottom} 74%)` }} />

        {/* sun / warmth */}
        <div
          className="absolute h-[26vmin] w-[26vmin] rounded-full"
          style={{
            left: `${sunX}%`,
            top: `${sunY}%`,
            transform: "translate(-50%, -50%)",
            background: `radial-gradient(circle, rgba(255,235,170,0.95) 0%, rgba(255,208,102,0.42) 40%, rgba(255,208,102,0) 72%)`,
          }}
        />
        <div
          className="absolute h-[7vmin] w-[7vmin] rounded-full bg-[#FFDB70]"
          style={{ left: `${sunX}%`, top: `${sunY}%`, transform: "translate(-50%, -50%)" }}
        />

        {/* --------------------------------------------- landscape base */}
        <svg viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-[52%] w-full" aria-hidden="true">
          <path d="M0 190q300-70 720-16t720-34V420H0Z" fill="#D9F3C5" />
          <Tree x={56} y={264} s={0.9} delay={0.3} />
          <Tree x={1180} y={250} s={0.95} hue="#93D67C" delay={1.1} />
          <Tree x={1372} y={262} s={0.7} delay={0.7} />
          <path d="M0 250q340-58 720-6t720-28V420H0Z" fill="#C5ECAA" />

          {/* the school, with windows that brighten as the day goes on */}
          <Schoolhouse x={720} y={326} s={0.66} glow={0.45 + sun * 0.55} />
          <Bush x={588} y={330} s={0.7} />
          <Bush x={852} y={330} s={0.7} />
          <Tree x={452} y={338} s={1.25} delay={0.9} />
          <Tree x={1010} y={342} s={1.1} hue="#93D67C" delay={1.6} />

          <path d="M0 330q360-40 720 0t720-8V420H0Z" fill="#9FDD82" />
          <path d="M698 328c-6 26 44 34 26 92h104c-18-40 34-58-76-92Z" fill="#FBEBCB" />

          {/* the day going on around it */}
          <g transform="translate(560 404) scale(0.74)"><SittingKid skin="#F3C9A5" hair="#7A4A2C" cut="bob" top="var(--color-lilac)" bottom="var(--color-lilac)" joy /></g>
          <g transform="translate(612 404) scale(0.74)">
            <rect x="-24" y="-22" width="22" height="22" rx="5.5" fill="var(--color-coral)" />
            <rect x="0" y="-22" width="22" height="22" rx="5.5" fill="var(--color-yolk)" />
            <rect x="-12" y="-44" width="22" height="22" rx="5.5" fill="var(--color-sky)" />
          </g>
          <g transform="translate(940 406) scale(0.74)"><ReadingKid skin="#A8683F" hair="#2E2320" cut="buns" top="#FF8DB4" bottom="#F2639B" joy /></g>
          <g transform="translate(1100 408) scale(0.74)"><KneelingKid skin="#B97A4E" hair="#3A2A22" cut="curly" top="var(--color-yolk)" bottom="#4C8EDB" /></g>

          <Flower x={330} y={412} kind="daisy" delay={0} s={0.8} />
          <Flower x={1240} y={414} kind="buttercup" delay={0.8} s={0.8} />
          <Flower x={846} y={416} kind="daisy" delay={1.4} s={0.7} />
        </svg>

        {/* evening stars fade in on the last step */}
        <div className="pointer-events-none absolute inset-0" style={{ opacity: Math.max(0, (sun - 0.72) / 0.28) }}>
          {[[14, 16], [31, 9], [58, 20], [73, 11], [88, 24], [45, 6], [22, 27]].map(([x, y], k) => (
            <span key={k} className="absolute h-1.5 w-1.5 rounded-full bg-white animate-twinkle"
              style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${k * 0.5}s` }} />
          ))}
        </div>

        {/* ------------------------------------------------------ copy */}
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-5 sm:px-8">
          {/* Section label doubles as the h2 so the outline never skips a level. */}
          <Eyebrow as="h2" tone="yolk">A day at Tiny Troves</Eyebrow>

          <div className="max-w-[34rem] rounded-[1.75rem] bg-white p-6 lift-lg sm:p-8">
            <div key={active} style={{ animation: "day-in 620ms var(--ease-soft) both" }}>
              <p className="font-display text-[0.95rem] font-medium tracking-[0.01em] text-coral-deep">
                {daySteps[active].kicker}
              </p>
              <p className="mt-1 font-display text-[2.05rem] leading-none text-ink">
                {daySteps[active].time}
              </p>
              <h3 className="mt-3 font-display text-[1.5rem] text-ink">{daySteps[active].title}</h3>
              <p className="mt-2.5 text-[0.97rem] leading-relaxed text-ink-soft">
                {daySteps[active].body}
              </p>
            </div>
          </div>

          {/* timeline rail */}
          {/* on its own white strip, so the times stay readable over the picture */}
          <ol className="mt-4 flex max-w-[34rem] items-start gap-1.5 rounded-2xl bg-white/90 px-4 pb-2.5 pt-3.5 lift-sm sm:mt-5" aria-label="Daily schedule">
            {daySteps.map((s, k) => (
              <li key={s.time} className="group flex-1">
                <span
                  className="block h-1.5 w-full rounded-full transition-colors duration-500"
                  style={{ background: k <= active ? "var(--color-coral)" : "var(--color-hairline)" }}
                />
                <span className="mt-2 block font-display text-[0.78rem] text-ink-soft sm:text-[0.85rem]">
                  {s.short}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <style>{`
        @keyframes day-in {
          from { opacity: 0; transform: translate3d(0, 16px, 0); }
          to   { opacity: 1; transform: none; }
        }
      `}</style>
    </section>
  );
}
