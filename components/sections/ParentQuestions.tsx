"use client";

import Reveal from "@/components/ui/Reveal";
import { parentQuestions } from "@/lib/content";
import Eyebrow from "@/components/ui/Eyebrow";

const TONE: Record<string, { bg: string; fg: string; solid: string }> = {
  coral: { bg: "var(--color-coral-50)", fg: "var(--color-coral-deep)", solid: "var(--color-coral)" },
  yolk: { bg: "var(--color-yolk-50)", fg: "var(--color-yolk-deep)", solid: "var(--color-yolk)" },
  sage: { bg: "var(--color-sage-50)", fg: "var(--color-sage-deep)", solid: "var(--color-sage)" },
  lilac: { bg: "#ECE4FE", fg: "var(--color-lilac-deep)", solid: "var(--color-lilac)" },
  sky: { bg: "var(--color-sky-50)", fg: "var(--color-sky-deep)", solid: "var(--color-sky)" },
};

export default function ParentQuestions() {
  return (
    <section className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-[44rem] text-center">
          <Eyebrow className="mx-auto mb-4">Why parents choose Tiny Troves</Eyebrow>
          <h2 className="text-title text-ink">
            The questions you&apos;re
            <br />
            <span className="italic text-coral-deep">actually asking.</span>
          </h2>
          <p className="text-lede mx-auto mt-5 max-w-[48ch] text-ink-soft">
            Not a feature list. These are the five things every parent wonders on the
            drive home from a school visit.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {parentQuestions.map((p, i) => {
            const t = TONE[p.tone];
            // First card spans wide on large screens — breaks the grid rhythm.
            const wide = i === 0 ? "lg:col-span-2" : "";
            return (
              <Reveal key={p.q} as="li" delay={i * 80} className={wide}>
                <article
                  className="group h-full rounded-[1.75rem] p-6 lift-sm transition-shadow duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:lift-md sm:p-7"
                  style={{ background: t.bg }}
                >
                  <span
                    className="mb-4 inline-grid h-10 w-10 place-items-center rounded-full font-display text-[1.15rem] text-ink"
                    style={{ background: t.solid }}
                  >
                    ?
                  </span>
                  <h3 className="font-display text-[1.35rem] leading-snug text-ink sm:text-[1.5rem]">
                    &ldquo;{p.q}&rdquo;
                  </h3>
                  <div className="mt-4 flex items-start gap-2.5">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-1 shrink-0 transition-transform duration-500 group-hover:translate-x-1" style={{ color: t.fg }}>
                      <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <p className="text-[0.95rem] leading-relaxed text-ink-soft">{p.a}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
