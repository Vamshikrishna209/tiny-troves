"use client";

import { useMemo } from "react";
import { AnimatePresence, m } from "motion/react";
import { TROVES, type TroveId } from "./troves";

const INKS = [
  "var(--color-coral)",
  "var(--color-yolk-deep)",
  "var(--color-sky-deep)",
  "var(--color-sage-deep)",
  "var(--color-lilac-deep)",
];

/**
 * The scoreboard under the headline: one dot per toy on show, a count, and a
 * line that says what just happened. It also carries the only hint that the
 * picture is playable, so it reads as an invitation before anything is found.
 */
export default function TroveHunt({
  found,
  available,
}: {
  found: TroveId[];
  available: ReadonlySet<TroveId>;
}) {
  const total = available.size;
  const got = found.filter((id) => available.has(id));
  const done = total > 0 && got.length === total;
  const latest = got[got.length - 1];

  const line = done
    ? `That's all ${total}. There are plenty more in the classroom.`
    : latest
      ? TROVES.find((t) => t.id === latest)!.note
      : "Psst. This picture plays back. Poke around and see what's hiding.";

  return (
    <div className="mt-3 sm:flex sm:items-center sm:gap-4">
      {/* Height is reserved so the count arriving after hydration moves nothing. */}
      <div className="relative flex h-5 shrink-0 items-center gap-3">
        {total > 0 && (
          <>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {Array.from({ length: total }, (_, i) => (
                <span
                  key={i}
                  className="relative grid h-3 w-3 place-items-center rounded-full bg-white/80 ring-1 ring-hairline"
                >
                  {i < got.length && (
                    <m.span
                      className="absolute inset-0 rounded-full"
                      style={{ background: INKS[i % INKS.length] }}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 500, damping: 15 }}
                    />
                  )}
                </span>
              ))}
            </div>
            <span className="font-display text-[0.9rem] text-ink-soft">
              {got.length} of {total} found
            </span>
            {done && <Confetti />}
          </>
        )}
      </div>

      <div className="mt-1.5 min-h-[2.9em] text-[0.9rem] leading-[1.45] text-ink-soft sm:mt-0 sm:min-h-[1.45em]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <m.p
            key={line}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {line}
          </m.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

/** One burst of paper from the dots when the last toy is found. */
function Confetti() {
  // Only ever mounted after an interaction, so random values can't mismatch the server render.
  const bits = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => {
        const angle = -Math.PI * (0.08 + Math.random() * 0.84); // a fan above the dots
        const reach = 70 + Math.random() * 110;
        return {
          x: Math.cos(angle) * reach + 60,
          y: Math.sin(angle) * reach,
          turn: (Math.random() - 0.5) * 540,
          color: INKS[i % INKS.length],
          wide: i % 3 === 0,
          delay: Math.random() * 0.12,
        };
      }),
    []
  );

  return (
    <span className="pointer-events-none absolute left-0 top-1/2" aria-hidden="true">
      {bits.map((b, i) => (
        <m.span
          key={i}
          className="absolute block rounded-[2px]"
          style={{ width: b.wide ? 10 : 6, height: 6, background: b.color }}
          initial={{ x: 60, y: 0, opacity: 1, rotate: 0 }}
          animate={{ x: b.x, y: [0, b.y, b.y + 90], opacity: [1, 1, 0], rotate: b.turn }}
          transition={{ duration: 1.5, delay: b.delay, ease: "easeOut", times: [0, 0.4, 1] }}
        />
      ))}
    </span>
  );
}
