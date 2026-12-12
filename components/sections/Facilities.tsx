"use client";

import { useState } from "react";
import Photo, { type Scene } from "@/components/ui/Photo";
import Eyebrow from "@/components/ui/Eyebrow";
import { Bush, Flower, Tree } from "@/components/art/Scenery";
import Reveal from "@/components/ui/Reveal";
import { Glyph } from "@/components/art/Icons";
import { facilities } from "@/lib/content";
import { facilityPhotos } from "@/lib/gallery";

const ICONS = ["book", "brush", "leaf", "apple", "heart"];
const HUES = [
  "var(--color-sky)",
  "var(--color-lilac)",
  "var(--color-sage)",
  "var(--color-coral)",
  "var(--color-yolk)",
];
const DEEP = [
  "var(--color-sky-deep)",
  "var(--color-lilac-deep)",
  "var(--color-sage-deep)",
  "var(--color-coral-deep)",
  "var(--color-yolk-deep)",
];

/** Which little scene stands in for each space until the school's own photo is supplied. */
const SCENES: Record<string, Scene> = {
  learning: "story", creative: "paint", outdoor: "play", meals: "table", care: "friends",
};

/** A plan of the school as a child might draw it — five places, one centre. */
export default function Facilities() {
  const [active, setActive] = useState(4); // start at the heart of the school
  const cur = facilities[active];

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div
        className="absolute inset-0 -z-10"
        style={{ background: "linear-gradient(180deg, var(--color-cream) 0%, var(--color-sky-50) 100%)" }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-[42rem] text-center">
          <Eyebrow tone="sky" className="mx-auto mb-4">Facilities</Eyebrow>
          <h2 className="text-title text-ink">
            A small school,
            <br />
            <span className="italic text-sky-deep">laid out simply.</span>
          </h2>
          <p className="text-lede mx-auto mt-5 max-w-[46ch] text-ink-soft">
            Tap a space to see it. Everything is on one level, within sight of an
            adult, and built at a child&apos;s height.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:gap-14">
          {/* ---------------------------------------------------- the map */}
          <Reveal className="relative">
            <div className="relative mx-auto aspect-[4/3] w-full max-w-[640px]">
              <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden="true">
                {/* plot */}
                <rect x="14" y="14" width="372" height="272" rx="28" fill="#C5ECAA" />
                <path d="M14 196q96-26 186-8t186-20v90a28 28 0 0 1-28 28H42a28 28 0 0 1-28-28Z" fill="#B3E697" />

                {/* paths from centre */}
                {facilities.slice(0, 4).map((f, i) => (
                  <line
                    key={f.id}
                    x1="200" y1="150"
                    x2={(f.pos.x / 100) * 400}
                    y2={(f.pos.y / 100) * 300}
                    stroke={active === i ? HUES[i] : "#FBEBCB"}
                    strokeWidth={active === i ? 12 : 10}
                    strokeLinecap="round"
                    style={{ transition: "stroke 500ms ease, stroke-width 500ms ease" }}
                  />
                ))}

                {/* scattered greenery so the plan feels like a place */}
                <Tree x={50} y={86} s={0.34} delay={0.2} />
                <Tree x={350} y={90} s={0.36} hue="#93D67C" delay={0.9} />
                <Tree x={118} y={62} s={0.26} delay={1.4} />
                <Bush x={50} y={262} s={0.34} />
                <Bush x={352} y={258} s={0.34} />
                <Flower x={112} y={268} kind="daisy" delay={0} s={0.42} />
                <Flower x={292} y={270} kind="buttercup" delay={0.6} s={0.42} />
                <Flower x={306} y={60} kind="daisy" delay={1.1} s={0.36} />
              </svg>

              {/* hotspots */}
              {facilities.map((f, i) => {
                const on = i === active;
                return (
                  <button
                    key={f.id}
                    onClick={() => setActive(i)}
                    onPointerEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="absolute grid place-items-center rounded-3xl transition-[width,height,transform,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      left: `${f.pos.x}%`,
                      top: `${f.pos.y}%`,
                      transform: `translate(-50%, -50%) scale(${on ? 1 : 0.92})`,
                      // shrink with the map on phones, so neighbouring tiles never overlap
                      width: on ? "min(104px, 22vw)" : "min(86px, 18.5vw)",
                      height: on ? "min(104px, 22vw)" : "min(86px, 18.5vw)",
                      background: on ? HUES[i] : "#fff",
                      color: on ? "#fff" : DEEP[i],
                      boxShadow: on
                        ? "0 12px 30px -10px rgba(120,92,52,0.38)"
                        : "0 3px 12px -5px rgba(120,92,52,0.22)",
                      zIndex: on ? 3 : 2,
                    }}
                    aria-pressed={on}
                  >
                    <span className="flex flex-col items-center gap-1 px-1 text-center">
                      {Glyph[ICONS[i]]({ className: on ? "h-7 w-7" : "h-6 w-6" })}
                      <span className="font-display text-[0.68rem] leading-tight sm:text-[0.75rem]">
                        {f.label.split(" ")[0]}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* -------------------------------------------------- the detail */}
          <Reveal delay={100}>
            <div className="overflow-hidden rounded-[1.75rem] bg-white lift-md">
              <figure className="relative aspect-[16/11] bg-sky-50">
                <Photo
                  key={cur.id}
                  src={facilityPhotos[cur.id]?.src}
                  alt={facilityPhotos[cur.id]?.alt ?? cur.label}
                  position={facilityPhotos[cur.id]?.position}
                  seed={active}
                  scene={SCENES[cur.id]}
                  sizes="(max-width: 1024px) 92vw, 25rem"
                />
              </figure>
              <div key={cur.id} className="p-6" style={{ animation: "fac-in 520ms var(--ease-soft) both" }}>
                <span
                  className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-display text-[0.9rem] text-ink"
                  style={{ background: HUES[active] }}
                >
                  {Glyph[ICONS[active]]({ className: "h-3.5 w-3.5" })}
                  {cur.label}
                </span>
                <p className="mt-3.5 text-[0.98rem] leading-relaxed text-ink-soft">{cur.body}</p>
              </div>
            </div>

            <ul className="mt-4 flex flex-wrap gap-1.5">
              {facilities.map((f, i) => (
                <li key={f.id}>
                  <button
                    onClick={() => setActive(i)}
                    className="rounded-full border bg-white/80 px-3.5 py-1.5 font-display text-[0.9rem] transition-colors duration-200"
                    style={{
                      borderColor: i === active ? HUES[i] : "var(--color-hairline)",
                      background: i === active ? HUES[i] : undefined,
                      color: i === active ? "var(--color-ink)" : "var(--color-ink-soft)",
                    }}
                  >
                    {f.label}
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <style>{`
        @keyframes fac-in {
          from { opacity: 0; transform: translate3d(0, 10px, 0); }
          to   { opacity: 1; transform: none; }
        }
      `}</style>
    </section>
  );
}
