"use client";

import HeroScene from "@/components/hero/HeroScene";
import { Arrow, Button } from "@/components/ui/Button";
import { useVisitDialog } from "@/components/ui/VisitDialog";
import { school } from "@/lib/content";

export default function Hero() {
  const { open } = useVisitDialog();

  return (
    <section id="top" className="relative isolate min-h-[100svh] overflow-hidden">
      <HeroScene />

      {/* Legibility wash — warm, not a grey scrim.
          Narrow screens need a vertical fade (the copy sits over the school);
          wider ones only need to lift the left column. */}
      <div
        className="pointer-events-none absolute inset-0 sm:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,251,243,0.97) 0%, rgba(255,251,243,0.96) 58%, rgba(255,251,243,0.82) 70%, rgba(255,251,243,0.30) 82%, rgba(255,251,243,0) 93%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 hidden sm:block"
        style={{
          background:
            "radial-gradient(115% 78% at 22% 34%, rgba(255,251,243,0.94) 0%, rgba(255,251,243,0.72) 38%, rgba(255,251,243,0) 72%)",
        }}
      />

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-start px-5 pb-32 pt-24 sm:justify-center sm:px-8 sm:pt-28 lg:pb-40">
        <div className="max-w-[min(100%,44rem)]">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-hairline bg-white/70 px-4 py-1.5 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-ink-soft backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-coral" />
            Preschool · Ages {school.ages} · Anekal
          </p>

          <h1 className="text-display text-ink">
            {["A little world", "for big"].map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.06em]">
                <span
                  className="block"
                  style={{
                    animation: `hero-line 900ms var(--ease-soft) ${i * 110}ms both`,
                  }}
                >
                  {line}
                </span>
              </span>
            ))}
            <span className="block overflow-hidden pb-[0.08em] pr-[0.08em]">
              <span
                className="block italic text-coral-deep"
                style={{ animation: "hero-line 900ms var(--ease-soft) 220ms both" }}
              >
                imaginations.
              </span>
            </span>
          </h1>

          <p
            className="text-lede mt-6 max-w-[46ch] text-ink-soft"
            style={{ animation: "hero-line 900ms var(--ease-soft) 380ms both" }}
          >
            A second home for children aged {school.ages}, where curiosity leads the
            day and someone is always paying attention.
          </p>

          <div
            className="mt-8 flex flex-wrap items-center gap-3"
            style={{ animation: "hero-line 900ms var(--ease-soft) 480ms both" }}
          >
            <Button onClick={open}>
              Book a Visit <Arrow />
            </Button>
            <Button href="#welcome" variant="secondary">
              Explore Tiny Troves
            </Button>
          </div>

          <p
            className="mt-5 text-[0.9rem] italic text-ink-mute"
            style={{ animation: "hero-line 900ms var(--ease-soft) 580ms both" }}
          >
            Come see where your child&apos;s next little adventure begins.
          </p>
        </div>
      </div>

      {/* scroll hint */}
      <a
        href="#welcome"
        className="absolute bottom-7 right-8 z-10 hidden flex-col items-center gap-2 text-ink-mute transition-colors hover:text-ink sm:flex"
        aria-label="Scroll to explore"
        style={{ animation: "hero-line 900ms var(--ease-soft) 700ms both" }}
      >
        <span className="text-[0.72rem] font-semibold uppercase tracking-[0.2em]">Scroll</span>
        <span className="grid h-9 w-9 place-items-center rounded-full border border-hairline bg-white/70 backdrop-blur-sm animate-bob">
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path d="M6.5 2v9M3 7.5l3.5 3.5L10 7.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </a>

      <style>{`
        @keyframes hero-line {
          from { opacity: 0; transform: translate3d(0, 0.5em, 0); }
          to   { opacity: 1; transform: none; }
        }
      `}</style>
    </section>
  );
}
