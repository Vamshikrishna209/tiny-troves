"use client";

import Reveal from "@/components/ui/Reveal";
import { useAmbient } from "@/lib/hooks";
import { care } from "@/lib/content";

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
        </defs>

        <g clipPath="url(#careBlob)">
          <rect width="520" height="440" fill="var(--color-sage-50)" />
          <circle cx="128" cy="100" r="40" fill="var(--color-yolk)" opacity="0.45" />

          {/* classroom wall + window */}
          <rect x="60" y="120" width="400" height="180" rx="16" fill="var(--color-paper)" />
          <rect x="96" y="152" width="96" height="80" rx="12" fill="var(--color-sky-50)" stroke="var(--color-hairline)" strokeWidth="3" />
          <path d="M144 152v80M96 192h96" stroke="var(--color-hairline)" strokeWidth="3" />

          {/* secure gate, latched high */}
          <g transform="translate(340 150)">
            <rect x="0" y="0" width="96" height="150" rx="8" fill="none" stroke="var(--color-sage-deep)" strokeWidth="5" />
            {[20, 40, 60, 76].map((x) => (
              <path key={x} d={`M${x} 8v134`} stroke="var(--color-sage-deep)" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
            ))}
            <circle cx="96" cy="52" r="9" fill="var(--color-yolk-deep)" />
            <path d="M92 52a4 4 0 0 1 8 0" stroke="#fff" strokeWidth="2.6" fill="none" />
          </g>

          {/* shelf with a plant and a meal */}
          <rect x="96" y="276" width="112" height="8" rx="4" fill="var(--color-sand)" />
          <g transform="translate(122 276)">
            <path d="M0 0v-22" stroke="var(--color-sage-deep)" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M0-14c-9 0-14-5-14-14 9 0 14 5 14 14ZM0-18c8 0 13-5 13-13-8 0-13 5-13 13Z" fill="var(--color-sage)" />
          </g>
          <g transform="translate(178 276)">
            <path d="M-16 0a16 16 0 0 1 32 0Z" fill="var(--color-coral)" opacity="0.85" />
            <circle cx="0" cy="-14" r="7" fill="var(--color-yolk)" />
          </g>

          {/* ground */}
          <path d="M0 300h520v140H0Z" fill="var(--color-sage)" opacity="0.28" />
          <ellipse cx="250" cy="392" rx="150" ry="16" fill="var(--color-sage)" opacity="0.3" />

          {/* teacher, kneeling to eye level */}
          <g transform="translate(214 380)">
            <path d="M-30 0q4-46 30-46t30 46Z" fill="var(--color-lilac)" />
            <circle cx="0" cy="-62" r="21" fill="#D9A579" />
            <path d="M-21-64a21 21 0 0 1 42 0q-6-13-21-13t-21 13Z" fill="#3C2A24" />
            <circle cx="-7" cy="-63" r="2.4" fill="var(--color-ink)" />
            <circle cx="7" cy="-63" r="2.4" fill="var(--color-ink)" />
            <path d="M-6-55q6 5 12 0" stroke="var(--color-ink)" strokeWidth="2.1" strokeLinecap="round" fill="none" />
            {/* an offered hand */}
            <path d="M28-24q22 4 30 16" stroke="var(--color-lilac)" strokeWidth="13" strokeLinecap="round" fill="none" />
          </g>

          {/* child, met at their own height */}
          <g transform="translate(312 384)">
          <g className="animate-bob" style={{ animationDuration: "5.4s" }}>
            <path d="M-19 0v-34h38V0Z" fill="var(--color-coral)" opacity="0.8" />
            <rect x="-21" y="-56" width="42" height="30" rx="14" fill="var(--color-coral)" />
            <circle cx="0" cy="-72" r="17" fill="#F0C49B" />
            <path d="M-17-74a17 17 0 0 1 34 0q-9-8-17-3-8-5-17 3Z" fill="#5B3A2E" />
            <circle cx="-6" cy="-72" r="2.2" fill="var(--color-ink)" />
            <circle cx="6" cy="-72" r="2.2" fill="var(--color-ink)" />
            <path d="M-5-65q5 4 10 0" stroke="var(--color-ink)" strokeWidth="1.9" strokeLinecap="round" fill="none" />
            <path d="M-24-30q-20 4-26 16" stroke="var(--color-coral)" strokeWidth="11" strokeLinecap="round" fill="none" />
          </g>
          </g>
        </g>

        <path
          d="M262 12c118 0 246 66 246 200s-116 216-246 216S16 346 16 212 144 12 262 12Z"
          fill="none" stroke="#fff" strokeWidth="10" opacity="0.85"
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
        style={{ background: "linear-gradient(180deg, var(--color-paper) 0%, var(--color-sage-50) 55%, var(--color-cream) 100%)" }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="mb-3 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">
              Safety &amp; care
            </p>
            <h2 className="text-title text-ink">
              While they explore,
              <br />
              <span className="italic text-sage-deep">we take care.</span>
            </h2>
            <p className="text-lede mt-5 max-w-[46ch] text-ink-soft">
              The part of the day you don&apos;t get to see. Here is exactly how it
              works — no vague reassurance.
            </p>

            <ul className="mt-9 space-y-0">
              {care.map((c, i) => (
                <Reveal key={c.title} as="li" delay={i * 70}>
                  <div className="group flex gap-4 border-t border-hairline py-5 transition-colors hover:border-sage">
                    <span className="mt-1 font-display text-[0.85rem] tabular-nums text-ink-mute">
                      {String(i + 1).padStart(2, "0")}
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
