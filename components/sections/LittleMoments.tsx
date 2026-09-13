"use client";

import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import { littleMoments } from "@/lib/content";

/**
 * The emotional beat of the page. Large imagery, almost no copy.
 * Deliberately the quietest section in the design — it earns its weight by
 * sitting between two dense ones.
 */
export default function LittleMoments() {
  return (
    <section className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-[40rem] text-center">
          <p className="mb-3 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">
            Little moments
          </p>
          <h2 className="text-title text-ink">
            The firsts nobody
            <br />
            <span className="italic text-lilac-deep">puts on a report card.</span>
          </h2>
        </Reveal>

        <ul className="mt-16 space-y-20 sm:space-y-28">
          {littleMoments.map((m, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal key={m.first} as="li" delay={40}>
                <div
                  className={`grid items-center gap-7 sm:gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] ${
                    flip ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <figure className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-sand lift-lg sm:aspect-[16/10]">
                    <Photo
                      src={`/gallery/moment-0${i + 1}.jpg`}
                      alt={m.first}
                      seed={i + 2}
                      sizes="(max-width: 1024px) 92vw, 56vw"
                    />
                  </figure>

                  <div className={flip ? "lg:pr-6" : "lg:pl-6"}>
                    <span className="font-display text-[0.85rem] tabular-nums text-ink-mute">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-2 font-display text-[clamp(1.8rem,1.2rem+2vw,2.75rem)] leading-none text-ink">
                      {m.first}
                    </h3>
                    <p className="mt-4 max-w-[34ch] text-[1.02rem] leading-relaxed text-ink-soft">
                      {m.note}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
