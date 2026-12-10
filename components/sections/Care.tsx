"use client";

import Reveal from "@/components/ui/Reveal";
import { useAmbient } from "@/lib/hooks";
import { care } from "@/lib/content";
import { Cloud, Flower, Tree } from "@/components/art/Scenery";
import { KneelingAdult, WalkingKid } from "@/components/hero/kids";
import Eyebrow from "@/components/ui/Eyebrow";

/** Warm vignette: an adult at a child's height, a gated entrance, a shared meal. */
function CareScene() {
  const ref = useAmbient<HTMLDivElement>();
  return (
    <div ref={ref} className="relative">
      <svg viewBox="0 0 520 440" className="w-full" aria-hidden="true">
        <defs>
          <clipPath id="careBlob">
            <path d="M262 12c118 0 246 66 246 200s-116 216-246 216S16 346 16 212 144 12 262 12Z" />
          </clipPath>
          <linearGradient id="careSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#B5E3FB" />
            <stop offset="0.7" stopColor="#EAF7FF" />
          </linearGradient>
        </defs>

        <g clipPath="url(#careBlob)">
          <rect width="520" height="440" fill="url(#careSky)" />
          <circle cx="112" cy="84" r="46" fill="#FFE38A" opacity="0.45" />
          <circle cx="112" cy="84" r="25" fill="#FFDE8A" />
          <Cloud x={380} y={70} s={0.85} />
          <Tree x={470} y={306} s={0.9} delay={0.6} />

          {/* classroom wall, in the same cream and coral as the school */}
          <rect x="52" y="112" width="416" height="196" rx="18" fill="#FFF7E8" stroke="#F1DFC2" strokeWidth="3" />
          <path d="M58 116h404" stroke="#FFC4B1" strokeWidth="8" strokeLinecap="round" />

          {/* window */}
          <rect x="92" y="150" width="100" height="84" rx="12" fill="var(--color-yolk)" />
          <rect x="92" y="150" width="100" height="84" rx="12" fill="none" stroke="#F2B632" strokeWidth="4" />
          <path d="M142 150v84M92 192h100" stroke="#F2B632" strokeWidth="4" />

          {/* secure gate, latched high */}
          <g transform="translate(338 148)">
            <rect x="0" y="0" width="98" height="158" rx="10" fill="#E4F7DB" stroke="var(--color-sage-deep)" strokeWidth="5" />
            {[20, 40, 60, 78].map((x) => (
              <path key={x} d={`M${x} 8v142`} stroke="var(--color-sage-deep)" strokeWidth="4.5" strokeLinecap="round" />
            ))}
            <circle cx="98" cy="54" r="10" fill="var(--color-yolk-deep)" />
            <path d="M94 54a4 4 0 0 1 8 0" stroke="#fff" strokeWidth="2.6" fill="none" />
          </g>

          {/* shelf with a plant and a meal */}
          <rect x="92" y="272" width="116" height="9" rx="4.5" fill="#C98B52" />
          <g transform="translate(120 272)">
            <path d="M0 0v-22" stroke="var(--color-sage-deep)" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M0-14c-9 0-14-5-14-14 9 0 14 5 14 14ZM0-18c8 0 13-5 13-13-8 0-13 5-13 13Z" fill="var(--color-sage)" />
          </g>
          <g transform="translate(176 272)">
            <path d="M-16 0a16 16 0 0 1 32 0Z" fill="#fff" stroke="#E3D8C6" strokeWidth="1.5" />
            <circle cx="0" cy="-16" r="7" fill="var(--color-coral)" />
          </g>

          {/* ground */}
          <path d="M0 304q130-12 260-4t260-8v148H0Z" fill="#B3E697" />
          <path d="M0 372q130-12 260-4t260-8v80H0Z" fill="#9FDD82" />
          <Flower x={66} y={420} kind="daisy" delay={0} s={0.8} />
          <Flower x={454} y={416} kind="buttercup" delay={0.7} s={0.8} />

          {/* teacher, kneeling to eye level */}
          <g transform="translate(206 398) scale(1.12)">
            <KneelingAdult skin="#D9A579" hair="#3C2A24" cut="bun" top="var(--color-lilac)" bottom="#5B4BB0" />
          </g>

          {/* child, met at their own height */}
          <g transform="translate(326 398)">
            <g className="animate-bob" style={{ animationDuration: "5.4s" }}>
              <g transform="scale(-1.12 1.12)">
                <WalkingKid skin="#F0C49B" hair="#5B3A2E" cut="short" top="var(--color-coral)" bottom="#3D6FB8" stride={10} joy />
              </g>
            </g>
          </g>
        </g>

        <path
          d="M262 12c118 0 246 66 246 200s-116 216-246 216S16 346 16 212 144 12 262 12Z"
          fill="none" stroke="#fff" strokeWidth="10"
        />
      </svg>
    </div>
  );
}

export default function Care() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div
        className="absolute inset-0 -z-10"
        style={{ background: "linear-gradient(180deg, var(--color-sky-50) 0%, var(--color-sage-50) 55%, var(--color-cream) 100%)" }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Eyebrow tone="sage">Safety &amp; care</Eyebrow>
            <h2 className="text-title text-ink">
              While they explore,
              <br />
              <span className="italic text-sage-deep">we take care.</span>
            </h2>
            <p className="text-lede mt-5 max-w-[46ch] text-ink-soft">
              The part of the day you don&apos;t get to see. Here is exactly how it
              works — no vague reassurance.
            </p>

            <ul className="mt-9 space-y-3">
              {care.map((c, i) => (
                <Reveal key={c.title} as="li" delay={i * 70}>
                  <div className="group flex gap-4 rounded-[1.4rem] bg-white p-5 lift-sm transition-shadow duration-300 hover:lift-md">
                    <span
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full font-display text-[0.95rem] text-ink"
                      style={{ background: `var(--color-${["coral", "yolk", "sage", "sky", "lilac"][i % 5]})` }}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-[1.2rem] text-ink transition-colors group-hover:text-sage-deep">
                        {c.title}
                      </h3>
                      <p className="mt-1.5 max-w-[46ch] text-[0.94rem] leading-relaxed text-ink-soft">
                        {c.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className="lg:sticky lg:top-28">
            <CareScene />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
