"use client";

import { Arrow, Button } from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { useVisitDialog } from "@/components/ui/VisitDialog";
import { useAmbient } from "@/lib/hooks";

/**
 * Stands where testimonials would normally go.
 *
 * We have no verified parent quotes for Tiny Troves, and the brief is explicit
 * that none should be invented. An honest invitation is stronger than an
 * anonymous five-star card — and it keeps the page trustworthy, which is the
 * whole point of this section.
 */
export default function Invitation() {
  const ref = useAmbient<HTMLElement>();

  return (
    <section ref={ref} className="relative overflow-hidden py-24 sm:py-32">
      <div
        className="absolute inset-0 -z-10"
        style={{ background: "linear-gradient(180deg, var(--color-cream) 0%, var(--color-coral-50) 100%)" }}
      />

      {/* drifting paper shapes */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <span className="absolute left-[8%] top-[18%] h-24 w-24 blob-a bg-yolk/35 animate-bob" />
        <span className="absolute right-[11%] top-[26%] h-16 w-16 blob-b bg-sky/35 animate-bob" style={{ animationDelay: "1.4s" }} />
        <span className="absolute bottom-[16%] left-[16%] h-14 w-14 blob-c bg-lilac/40 animate-bob" style={{ animationDelay: "2.6s" }} />
        <span className="absolute bottom-[22%] right-[18%] h-20 w-20 blob-a bg-sage/35 animate-bob" style={{ animationDelay: "0.7s" }} />
      </div>

      <Reveal className="mx-auto max-w-[46rem] px-5 text-center sm:px-8">
        <span className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-3xl bg-white lift-md">
          <svg width="26" height="26" viewBox="0 0 32 32" fill="none" stroke="var(--color-coral-deep)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 27S4 20 4 12a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 8-12 15-12 15Z" />
          </svg>
        </span>

        <h2 className="text-title text-ink">Come experience Tiny Troves.</h2>

        <p className="text-lede mx-auto mt-6 max-w-[44ch] text-ink-soft">
          We could fill this space with glowing quotes. We&apos;d rather you came on
          an ordinary Tuesday morning, watched the room for twenty minutes, and
          decided for yourself.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <VisitButton />
        </div>

        <p className="mt-5 text-[0.9rem] italic text-ink-mute">
          Open-door policy. No appointment strictly necessary — though it helps.
        </p>
      </Reveal>
    </section>
  );
}

function VisitButton() {
  const { open } = useVisitDialog();
  return (
    <Button onClick={open}>
      Book a Visit <Arrow />
    </Button>
  );
}
