"use client";

import { useCallback, useMemo, useState } from "react";
import { LazyMotion, MotionConfig, domAnimation, m } from "motion/react";
import HeroScene from "@/components/hero/HeroScene";
import Butterfly from "@/components/hero/Butterfly";
import TroveHunt from "@/components/hero/TroveHunt";
import { TroveProvider, type TroveId } from "@/components/hero/troves";
import { Arrow, Button } from "@/components/ui/Button";
import { useVisitDialog } from "@/components/ui/VisitDialog";
import { school } from "@/lib/content";

const LETTER_INKS = [
  "var(--color-sky-deep)",
  "var(--color-yolk-deep)",
  "var(--color-sage-deep)",
  "var(--color-lilac-deep)",
];

/** The coloured end of the headline, one hoppable letter at a time. */
function PlayfulWords({ text }: { text: string }) {
  let n = 0; // runs across words, so neighbouring letters never share a colour
  return (
    <>
      {text.split(" ").map((word, w) => (
        <span key={w}>
          {w > 0 && " "}
          <span className="inline-block whitespace-nowrap">
            {[...word].map((ch) => {
              const i = n++;
              return (
                <m.span
                  key={i}
                  className="inline-block"
                  whileHover={{
                    y: "-0.13em",
                    rotate: i % 2 ? 7 : -7,
                    color: LETTER_INKS[i % LETTER_INKS.length],
                    transition: { type: "spring", stiffness: 520, damping: 11 },
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 14 }}
                >
                  {ch}
                </m.span>
              );
            })}
          </span>
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  const { open } = useVisitDialog();

  /* The hunt: which toys are on show at this screen size, and which have been found. */
  const [available, setAvailable] = useState<ReadonlySet<TroveId>>(() => new Set());
  const [found, setFound] = useState<TroveId[]>([]);

  const find = useCallback(
    (id: TroveId) => setFound((f) => (f.includes(id) ? f : [...f, id])),
    []
  );
  const onAvailable = useCallback(
    (ids: TroveId[]) =>
      setAvailable((prev) =>
        prev.size === ids.length && ids.every((id) => prev.has(id)) ? prev : new Set(ids)
      ),
    []
  );
  const troves = useMemo(() => ({ find, available }), [find, available]);

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <TroveProvider value={troves}>
          <section
            id="top"
            className="relative isolate min-h-[max(100svh,46rem)] overflow-hidden sm:min-h-[100svh]"
          >
            {/* The copy comes first in the document so it is read, and tabbed to,
                before the picture. It lets clicks through wherever there is no
                text, so the toys underneath stay reachable. */}
            <div className="pointer-events-none relative z-[2] mx-auto flex min-h-[max(100svh,46rem)] max-w-7xl flex-col justify-start px-5 pb-32 pt-24 sm:min-h-[100svh] sm:justify-center sm:px-8 sm:pb-32 sm:pt-24">
              <div className="max-w-[min(100%,44rem)] [&>*]:pointer-events-auto">
                {/* One line from tablets up; on phones the place drops to its own line. */}
                <p className="mb-3 flex w-fit items-center gap-2.5 whitespace-nowrap rounded-2xl bg-white/85 py-1.5 pl-3 pr-3.5 text-[0.62rem] font-semibold uppercase leading-[1.5] tracking-[0.08em] text-ink-soft ring-1 ring-hairline sm:mb-4 sm:rounded-full sm:pl-3.5 sm:pr-4 sm:text-[0.78rem] sm:tracking-[0.14em]">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-coral" aria-hidden="true" />
                  <span>
                    Preschool · Ages {school.ages}
                    <span className="max-sm:hidden"> · </span>
                    <span className="max-sm:block">{school.area}</span>
                  </span>
                </p>

                <h1 className="text-hero w-fit text-ink" aria-label="Where little hearts feel cared for and every child shines.">
                  {["Where little hearts", "feel cared for"].map((line, i) => (
                    <span key={i} className="block overflow-hidden pb-[0.06em]" aria-hidden="true">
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
                  {/* No clipping mask on this line: its letters hop when hovered. */}
                  <span className="block pb-[0.08em] pr-[0.08em]" aria-hidden="true">
                    <span
                      className="block"
                      style={{ animation: "hero-line 900ms var(--ease-soft) 220ms both" }}
                    >
                      and{" "}
                      <span className="cursor-default italic text-coral-deep">
                        <PlayfulWords text="every child shines." />
                      </span>
                    </span>
                  </span>
                </h1>

                <p
                  className="text-lede mt-4 max-w-[46ch] text-ink-soft"
                  style={{ animation: "hero-line 900ms var(--ease-soft) 380ms both" }}
                >
                  A joyful place to learn through play, explore with curiosity and grow
                  at your own pace.
                </p>

                <div
                  className="mt-5 flex w-fit flex-wrap items-center gap-3"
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
                  className="mt-4 w-fit text-[0.95rem] italic text-ink-soft"
                  style={{ animation: "hero-line 900ms var(--ease-soft) 560ms both" }}
                >
                  {school.tagline}
                </p>

                <div
                  className="w-fit max-w-[46ch] sm:max-w-none"
                  style={{ animation: "hero-line 900ms var(--ease-soft) 640ms both" }}
                >
                  <TroveHunt found={found} available={available} />
                </div>
              </div>
            </div>

            <HeroScene onAvailable={onAvailable} />

            {/* Legibility wash: warm, not a grey scrim.
                Narrow screens need a vertical fade (the copy sits above the school);
                wider ones only need to lift the left column. */}
            <div
              className="pointer-events-none absolute inset-0 z-[1] sm:hidden"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.78) 40%, rgba(255,255,255,0.78) 62%, rgba(255,255,255,0.3) 74%, rgba(255,255,255,0) 84%)",
              }}
            />
            <div
              className="pointer-events-none absolute inset-0 z-[1] hidden sm:block"
              style={{
                background:
                  "radial-gradient(70% 64% at 20% 40%, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.6) 45%, rgba(255,255,255,0) 100%)",
              }}
            />

            <Butterfly />

            {/* scroll hint */}
            <a
              href="#welcome"
              className="absolute bottom-7 right-8 z-10 hidden flex-col items-center gap-2 text-ink-mute transition-colors hover:text-ink sm:flex"
              aria-label="Scroll to explore"
              style={{ animation: "hero-line 900ms var(--ease-soft) 700ms both" }}
            >
              <span className="text-[0.8125rem] font-medium tracking-[0.01em]">Scroll</span>
              <span className="grid h-9 w-9 place-items-center rounded-full border border-hairline bg-white/80">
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
        </TroveProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
