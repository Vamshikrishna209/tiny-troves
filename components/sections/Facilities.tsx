"use client";

import { useState } from "react";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import { Glyph } from "@/components/art/Icons";
import { facilities } from "@/lib/content";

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

/** A plan of the school as a child might draw it — five places, one centre. */
export default function Facilities() {
  const [active, setActive] = useState(4); // start at the heart of the school
  const cur = facilities[active];

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div
        className="absolute inset-0 -z-10"
        style={{ background: "linear-gradient(180deg, var(--color-cream) 0%, var(--color-paper) 100%)" }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-[42rem] text-center">
          <p className="mb-3 text-[0.875rem] font-medium tracking-[0.01em] text-ink-mute">
            Facilities
          </p>
          <h2 className="text-title text-ink">
            A small school,
            <br />
            <span className=" text-sky-deep">laid out simply.</span>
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
                <rect x="14" y="14" width="372" height="272" rx="28" fill="var(--color-sage-50)" stroke="var(--color-hairline)" strokeWidth="2.5" strokeDasharray="7 7" />

                {/* paths from centre */}
                {facilities.slice(0, 4).map((f, i) => (
                  <line
                    key={f.id}
                    x1="200" y1="150"
                    x2={(f.pos.x / 100) * 400}
                    y2={(f.pos.y / 100) * 300}
                    stroke={active === i ? HUES[i] : "var(--color-sand)"}
                    strokeWidth={active === i ? 7 : 5}
                    strokeLinecap="round"
                    style={{ transition: "stroke 500ms ease, stroke-width 500ms ease" }}
                  />
                ))}

                {/* scattered greenery so the plan feels like a place */}
                {[[52, 62], [348, 66], [58, 240], [344, 236], [120, 40]].map(([x, y], k) => (
                  <g key={k} transform={`translate(${x} ${y})`}>
                    <g className="animate-sway" style={{ animationDelay: `${k * 0.6}s` }}>
                      <path d="M0 0v-13" stroke="var(--color-sage-deep)" strokeWidth="2.4" strokeLinecap="round" />
                      <circle cx="0" cy="-18" r="9" fill="var(--color-sage)" opacity="0.75" />
                    </g>
                  </g>
                ))}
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
                      width: on ? 104 : 86,
                      height: on ? 104 : 86,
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
                      <span className="font-display text-[0.75rem] leading-tight">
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
              <figure className="relative aspect-[16/11] bg-sand">
                <Photo
                  key={cur.id}
                  src={`/gallery/facility-${cur.id}.jpg`}
                  alt={cur.label}
                  seed={active}
                  sizes="(max-width: 1024px) 92vw, 25rem"
                />
              </figure>
              <div key={cur.id} className="p-6" style={{ animation: "fac-in 520ms var(--ease-soft) both" }}>
                <span
                  className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[0.8125rem] font-medium tracking-[0.01em] text-white"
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
                    className="rounded-full border px-3 py-1.5 text-[0.82rem] font-medium transition-colors duration-200"
                    style={{
                      borderColor: i === active ? HUES[i] : "var(--color-hairline)",
                      background: i === active ? HUES[i] : "transparent",
                      color: i === active ? "#fff" : "var(--color-ink-mute)",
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
