"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";
import { useAmbient, usePointerParallax, useScrollParallax } from "@/lib/hooks";
import { TROVES, type TroveId } from "./troves";
import {
  Ball, Blocks, Book, Canopy, Door, Friend, RainCloud, Rainbow, Sun, Swing,
} from "./toys";
import { KneelingKid, ReadingKid, SittingKid, SwingKid } from "./kids";

/**
 * The hero world.
 *
 * One inline SVG, no images, no WebGL. It paints on first frame and scales to
 * any viewport.
 *
 * Depth is done with CSS custom properties: usePointerParallax writes --px/--py
 * once per frame on the root, and each <g> multiplies them by its own depth
 * factor. Nothing re-renders; the browser only recomputes transforms.
 *
 * Nine things in the picture play back when poked (see ./toys and ./troves).
 * Everything else is ambient.
 */

/* --------------------------------------------------------------- helpers */

/**
 * How far the layers travel, as a share of their `depth`. Kept gentle on
 * purpose: the picture is something you aim at, and a toy that slides away
 * from the pointer is harder to poke.
 */
const DRIFT = 0.5;

/** Layer that drifts with the pointer. `depth` × DRIFT is px of travel at full deflection. */
function Layer({
  depth,
  children,
  className = "",
}: {
  depth: number;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <g
      className={className}
      style={{
        transform: `translate3d(calc(var(--px, 0) * ${depth * DRIFT}px), calc(var(--py, 0) * ${depth * DRIFT * 0.3}px), 0)`,
        transition: "transform 120ms linear",
        willChange: "transform",
      }}
    >
      {children}
    </g>
  );
}

function Bird({ x, y, s, dur, delay }: { x: number; y: number; s: number; dur: number; delay: number }) {
  return (
    <g style={{ animation: `drift-x ${dur}s linear ${delay}s infinite` }}>
      <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#8FB7CF" strokeWidth="2.6" strokeLinecap="round" fill="none">
        <path d="M-9 0q5-7 9 0" style={{ animation: "wing 0.45s ease-in-out infinite", transformOrigin: "0 0" }} />
        <path d="M0 0q5-7 9 0" style={{ animation: "wing 0.45s ease-in-out 0.06s infinite", transformOrigin: "0 0" }} />
      </g>
    </g>
  );
}

function Tree({ x, y, s, hue = "var(--color-sage)", delay = 0 }: { x: number; y: number; s: number; hue?: string; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-4 0v-52h8V0Z" fill={BARK} />
      <g style={{ animation: `sway 7s ease-in-out ${delay}s infinite`, transformOrigin: "0px -50px" }}>
        <circle cx="0" cy="-72" r="34" fill={hue} />
        <circle cx="-26" cy="-56" r="25" fill={hue} />
        <circle cx="26" cy="-58" r="23" fill={hue} />
        <circle cx="-9" cy="-88" r="21" fill="#A9E58F" />
        <circle cx="14" cy="-80" r="14" fill="#fff" opacity="0.18" />
      </g>
    </g>
  );
}

/** A round hedge with a few flowers in it. */
function Bush({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="-40" cy="-20" r="27" fill="#69C356" />
      <circle cx="42" cy="-18" r="27" fill="#69C356" />
      <circle cx="0" cy="-30" r="36" fill="#77CE62" />
      <path d="M-66 0q0-22 26-22h82q26 0 26 22Z" fill="#69C356" />
      <circle cx="-14" cy="-44" r="14" fill="#93DC7C" opacity="0.7" />
      {[[-34, -30], [10, -48], [40, -24], [-4, -16]].map(([fx, fy]) => (
        <g key={fx} transform={`translate(${fx} ${fy})`}>
          <circle r="6.5" fill="var(--color-yolk)" />
          <circle r="2.6" fill="#fff" />
        </g>
      ))}
    </g>
  );
}

/** Daisy (white) or buttercup (yellow) on a short stem. */
function Flower({ x, y, kind, delay }: { x: number; y: number; kind: "daisy" | "buttercup"; delay: number }) {
  const petal = kind === "daisy" ? "#fff" : "var(--color-yolk)";
  const heart = kind === "daisy" ? "var(--color-yolk)" : "var(--color-yolk-deep)";
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="animate-sway" style={{ animationDelay: `${delay}s` }}>
        <path d="M0 0v-32" stroke="var(--color-sage-deep)" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M0-12q-12-2-14-12q12 0 14 12ZM0-8q12-2 14-12q-12 0-14 12Z" fill="#69C356" />
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <ellipse key={a} cx="0" cy="-42" rx="5.5" ry="9.5" fill={petal} transform={`rotate(${a} 0 -33)`} />
        ))}
        <circle cx="0" cy="-33" r="5.5" fill={heart} />
      </g>
    </g>
  );
}

/* ------------------------------------------------------------------ scene */

const BARK = "#A8703F";

function HeroScene({ onAvailable }: { onAvailable: (ids: TroveId[]) => void }) {
  const ambientRef = useAmbient<HTMLDivElement>();
  const pointerRef = usePointerParallax<HTMLDivElement>();
  const scrollRef = useScrollParallax<HTMLDivElement>();
  const svgRef = useRef<SVGSVGElement>(null);
  const stageRef = useRef<SVGGElement>(null);

  const [rainbow, setRainbow] = useState(false);
  const onRain = useCallback(() => setRainbow(true), []);

  /* The picture is cropped differently on every screen, so work out which
     toys are actually on show and tell the hunt to count only those. */
  useEffect(() => {
    const svg = svgRef.current;
    const stage = stageRef.current;
    if (!svg || !stage) return;
    const measure = () => {
      // The stage, not the svg: on phones the stage is nudged sideways.
      const m = stage.getScreenCTM();
      if (!m) return;
      const box = svg.getBoundingClientRect();
      const wide = window.matchMedia("(min-width: 640px)").matches;
      onAvailable(
        TROVES.filter((t) => {
          if (t.sky && !wide) return false;
          const px = m.a * t.anchor[0] + m.e;
          const py = m.d * t.anchor[1] + m.f;
          return px > box.left + 16 && px < box.right - 16 && py > box.top && py < box.bottom - 8;
        }).map((t) => t.id)
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(svg);
    return () => ro.disconnect();
  }, [onAvailable]);

  return (
    <div
      ref={ambientRef}
      className="absolute inset-0 z-0 overflow-hidden"
      // The sky is painted here rather than inside the SVG, so it also fills
      // the space above the picture on phones without a seam.
      style={{ background: "linear-gradient(180deg, #B5E3FB 0%, #DDF2FE 50%, #F6FBFF 100%)" }}
    >
      {/* Phones get the picture as a band along the bottom, zoomed out far
          enough to fit the school and everyone playing in front of it. */}
      <div ref={pointerRef} className="absolute inset-x-0 bottom-0 h-[52%] sm:inset-0 sm:h-full">
        <div ref={scrollRef} className="absolute inset-0">
          <svg
            ref={svgRef}
            viewBox="0 0 1600 900"
            preserveAspectRatio="xMidYMax slice"
            className="h-full w-full"
            role="group"
            aria-label="A picture of the school playground. Some things in it move when you press them."
          >
            <defs>
              <radialGradient id="sunGlow">
                <stop offset="0%" stopColor="#FFE38A" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#FFC933" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#FFC933" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="roof" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF9A7E" />
                <stop offset="100%" stopColor="#F4694A" />
              </linearGradient>
              <linearGradient id="win" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFE98F" />
                <stop offset="100%" stopColor="var(--color-yolk)" />
              </linearGradient>
            </defs>

            {/* On phones the school sits right of centre in the artwork, so the
                whole stage slides left to bring it and the children into view. */}
            <g ref={stageRef} className="max-sm:[transform:translateX(-76px)]">
              {/* ---------------------------------------------------- sky */}
              <Layer depth={-6} className="max-sm:hidden">
                <Sun x={1290} y={170} />
              </Layer>

              <Layer depth={-10}>
                {[[520, 96], [1180, 74], [1450, 300], [880, 58], [1120, 250], [690, 132]].map(([x, y], i) => (
                  <g key={i} transform={`translate(${x} ${y})`}>
                    <path
                      d="M0 -11q2 9 11 11-9 2-11 11-2-9-11-11 9-2 11-11Z"
                      fill={i % 2 ? "var(--color-yolk)" : "#fff"}
                      className="animate-twinkle"
                      style={{ animationDelay: `${i * 0.7}s` }}
                    />
                  </g>
                ))}
              </Layer>

              <Layer depth={-14}>
                <RainCloud x={-60} y={130} s={2.1} dur={95} delay={-20} o={0.95} onRain={onRain} focusable />
                <RainCloud x={-60} y={255} s={1.5} dur={130} delay={-70} o={0.9} onRain={onRain} />
                <RainCloud x={-60} y={78} s={1.2} dur={160} delay={-110} o={0.8} onRain={onRain} />
              </Layer>

              <Layer depth={-20}>
                <Bird x={-60} y={210} s={1.6} dur={38} delay={-6} />
                <Bird x={-60} y={238} s={1.2} dur={38} delay={-4.4} />
                <Bird x={-60} y={150} s={1.3} dur={54} delay={-28} />
              </Layer>

              {/* its feet are hidden by the ground, so it seems to rise from the grass */}
              <Layer depth={4}>
                <Rainbow show={rainbow} cx={1040} cy={800} r={400} />
              </Layer>

              {/* --------------------------------------------------- hills */}
              <Layer depth={10}>
                <path d="M-60 650q290-90 580-40t560-20q280-60 580 30V900H-60Z" fill="#D9F3C5" />
              </Layer>
              <Layer depth={18}>
                <path d="M-60 705q330-80 700-24t1020-36V900H-60Z" fill="#C5ECAA" />
              </Layer>

              {/* ------------------------------------------ far tree line */}
              <Layer depth={24}>
                <Tree x={60} y={716} s={0.82} delay={0.4} />
                <Tree x={1550} y={708} s={0.8} delay={1.1} />
                <Tree x={690} y={702} s={0.66} hue="#93D67C" delay={1.8} />
              </Layer>

              {/* ------------------------------------------------- school */}
              <Layer depth={34}>
                <g transform="translate(790 472)">
                  {/* body */}
                  <rect x="0" y="90" width="330" height="200" rx="16" fill="#FFF7E8" />
                  <rect x="0" y="90" width="330" height="200" rx="16" fill="none" stroke="#F1DFC2" strokeWidth="3" />
                  {/* roof, with a paler eave along its lower edge */}
                  <path d="M-26 96 165 6l191 90Z" fill="url(#roof)" />
                  <path d="M-20 93h370" stroke="#FFC4B1" strokeWidth="7" strokeLinecap="round" />
                  {/* flag */}
                  <path d="M165 6V-46" stroke={BARK} strokeWidth="5" strokeLinecap="round" />
                  <path d="M167-44q30 6 0 20Z" fill="var(--color-yolk)" className="animate-sway" style={{ transformOrigin: "167px -34px" }} />
                  {/* windows, warm and lit */}
                  {[36, 232].map((wx) => (
                    <g key={wx}>
                      <rect x={wx} y="126" width="62" height="62" rx="10" fill="url(#win)" />
                      <rect x={wx} y="126" width="62" height="62" rx="10" fill="none" stroke="#F2B632" strokeWidth="3.5" />
                      <path d={`M${wx + 31} 126v62M${wx} 157h62`} stroke="#F2B632" strokeWidth="3.5" />
                    </g>
                  ))}
                  <Door />
                  {/* sign */}
                  <rect x="100" y="102" width="130" height="28" rx="14" fill="#fff" stroke="#F1DFC2" strokeWidth="2.5" />
                  <text
                    x="165" y="121" textAnchor="middle"
                    fontSize="13.5" fontWeight="600" letterSpacing="1.6"
                    fill="#8B5E34" style={{ fontFamily: "var(--font-display)" }}
                  >
                    PRESCHOOL
                  </text>
                </g>
                <Bush x={772} y={766} />
                <Bush x={1138} y={766} />
              </Layer>

              {/* --------------------------------------- big tree + swing */}
              <Layer depth={46}>
                <g transform="translate(1270 765)">
                  <path d="M-14 0v-200h28V0Z" fill={BARK} />
                  <path d="M8-150q56-12 100 4" stroke={BARK} strokeWidth="14" strokeLinecap="round" fill="none" />
                  <Canopy>
                    <g style={{ animation: "sway 8s ease-in-out infinite", transformOrigin: "0px -200px" }}>
                      <circle cx="0" cy="-262" r="108" fill="var(--color-sage)" />
                      <circle cx="-84" cy="-214" r="74" fill="var(--color-sage)" />
                      <circle cx="90" cy="-220" r="70" fill="#76C95F" />
                      <circle cx="-26" cy="-318" r="64" fill="#A9E58F" />
                      <circle cx="50" cy="-300" r="36" fill="#fff" opacity="0.2" />
                    </g>
                  </Canopy>
                  <Swing pivot={[88, -150]}>
                    <path d="M66-150v100M110-150v100" stroke="#8B5E34" strokeWidth="4" strokeLinecap="round" />
                    <rect x="58" y="-52" width="60" height="11" rx="5.5" fill="#C98B52" />
                    <g transform="translate(88 -52)">
                      <SwingKid skin="#F3C9A5" hair="#4A342A" cut="pigtails" top="var(--color-coral)" joy />
                    </g>
                  </Swing>
                </g>
              </Layer>

              {/* ------------------------------------------------- ground */}
              <Layer depth={58}>
                <path d="M-60 792q430-46 860-14t860-26V900H-60Z" fill="#B3E697" />
                <path d="M-60 830q410-34 860-8t860-20V900H-60Z" fill="#9FDD82" />
                {/* path from the door */}
                <path
                  d="M914 772C908 802 982 812 962 842C944 870 806 872 772 900H1034C1052 872 1082 850 1054 822C1032 800 1002 798 998 772Z"
                  fill="#FBEBCB"
                />
              </Layer>

              {/* --------------------------------------- children and toys */}
              <Layer depth={72}>
                <Friend x={285} y={880} s={1.1} label="A child with a magnifying glass" reach={[48, 122]}>
                  <KneelingKid skin="#B97A4E" hair="#3A2A22" cut="curly" top="var(--color-yolk)" bottom="#4C8EDB" />
                </Friend>
                {/* what the magnifying glass is pointed at */}
                <g transform="translate(381 882)">
                  <path d="M0 0v-36" stroke="var(--color-sage-deep)" strokeWidth="3.5" strokeLinecap="round" />
                  <path d="M0-14q-14-2-16-14q14 0 16 14ZM0-10q14-2 16-14q-14 0-16 14Z" fill="#69C356" />
                  <circle cx="1" cy="-42" r="8" fill="#F0432E" />
                  <path d="M1-50v16" stroke="var(--color-ink)" strokeWidth="1.4" />
                  <circle cx="-2.5" cy="-44" r="1.5" fill="var(--color-ink)" />
                  <circle cx="4.5" cy="-40" r="1.5" fill="var(--color-ink)" />
                  <circle cx="1" cy="-50" r="3.2" fill="var(--color-ink)" />
                </g>

                <Friend x={528} y={864} s={1.15} label="A child building with blocks" reach={[42, 110]}>
                  <SittingKid skin="#F3C9A5" hair="#7A4A2C" cut="bob" top="var(--color-lilac)" bottom="var(--color-lilac)" joy />
                </Friend>
                <g transform="translate(625 864) scale(1.5)">
                  <Blocks />
                </g>
                <Friend x={722} y={864} s={1.15} label="A child building with blocks" reach={[42, 110]} focusable>
                  <g transform="scale(-1 1)">
                    <SittingKid skin="#F0C49B" hair="#5B3A2E" cut="short" top="var(--color-sky)" bottom="#3D6FB8" />
                  </g>
                </Friend>

                <Ball x={808} y={852} />

                <g transform="translate(1175 876) scale(1.2)">
                  <ReadingKid skin="#A8683F" hair="#2E2320" cut="buns" top="#FF8DB4" bottom="#F2639B" joy>
                    <g transform="translate(0 -18) scale(0.66)">
                      <Book held />
                    </g>
                  </ReadingKid>
                </g>
              </Layer>

              {/* ------------------------- foreground: flowers, butterflies */}
              <Layer depth={92}>
                <Flower x={108} y={876} kind="daisy" delay={0} />
                <Flower x={470} y={884} kind="buttercup" delay={0.5} />
                <Flower x={1068} y={884} kind="buttercup" delay={1} />
                <Flower x={1322} y={872} kind="daisy" delay={1.5} />
                <Flower x={1520} y={880} kind="daisy" delay={2} />

                {[
                  { x: 742, y: 650, d: "0s", c: "var(--color-coral)" },
                  { x: 1440, y: 650, d: "3.1s", c: "var(--color-lilac)" },
                  { x: 404, y: 800, d: "5.4s", c: "var(--color-yolk-deep)" },
                ].map((b, i) => (
                  <g key={i} transform={`translate(${b.x} ${b.y})`}>
                    <g className="animate-flutter" style={{ animationDelay: b.d }}>
                      <ellipse cx="-6" cy="0" rx="7" ry="9" fill={b.c} opacity="0.95" style={{ animation: "wing 0.36s ease-in-out infinite", transformOrigin: "0 0" }} />
                      <ellipse cx="6" cy="0" rx="7" ry="9" fill={b.c} opacity="0.8" style={{ animation: "wing 0.36s ease-in-out 0.05s infinite", transformOrigin: "0 0" }} />
                      <path d="M0-6v12" stroke="var(--color-ink-soft)" strokeWidth="2" strokeLinecap="round" />
                    </g>
                  </g>
                ))}

                {/* leafy corners framing the front */}
                <g fill="#57B347">
                  <circle cx="10" cy="905" r="74" />
                  <circle cx="112" cy="922" r="56" />
                  <circle cx="1592" cy="900" r="78" />
                  <circle cx="1492" cy="922" r="56" />
                </g>
                <g fill="#6CC45A">
                  <circle cx="40" cy="880" r="30" />
                  <circle cx="1560" cy="872" r="32" />
                </g>
              </Layer>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

export default memo(HeroScene);
