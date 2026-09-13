"use client";

import { useAmbient, usePointerParallax, useScrollParallax } from "@/lib/hooks";

/**
 * The hero world.
 *
 * One inline SVG, no images, no WebGL, no animation library — roughly 14 KB
 * of markup that scales to any viewport and paints on first frame.
 *
 * Depth is done with CSS custom properties: usePointerParallax writes --px/--py
 * once per frame on the root, and each <g> multiplies them by its own depth
 * factor. Nothing re-renders; the browser only recomputes transforms.
 */

/* --------------------------------------------------------------- helpers */

/** Layer that drifts with the pointer. `depth` is px of travel at full deflection. */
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
        transform: `translate3d(calc(var(--px, 0) * ${depth}px), calc(var(--py, 0) * ${depth * 0.55}px), 0)`,
        transition: "transform 120ms linear",
        willChange: "transform",
      }}
    >
      {children}
    </g>
  );
}

function Cloud({ x, y, s, dur, delay, o = 1 }: { x: number; y: number; s: number; dur: number; delay: number; o?: number }) {
  return (
    <g style={{ animation: `drift-x ${dur}s linear ${delay}s infinite`, opacity: o }}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path
          d="M0 26c-11 0-20-8-20-18S-11-10 0-10c3-11 13-19 25-19 13 0 24 9 26 21 12 1 21 10 21 21 0 12-10 21-22 21H0Z"
          fill="#fff"
          opacity="0.95"
        />
        <path
          d="M6 26c-9 0-16-6-16-14 0-3 1-6 2-8 4 6 11 10 19 10 4 0 8-1 11-3-1 8-8 15-16 15Z"
          fill="var(--color-sky-50)"
          opacity="0.7"
        />
      </g>
    </g>
  );
}

function Bird({ x, y, s, dur, delay }: { x: number; y: number; s: number; dur: number; delay: number }) {
  return (
    <g style={{ animation: `drift-x ${dur}s linear ${delay}s infinite` }}>
      <g transform={`translate(${x} ${y}) scale(${s})`} stroke="var(--color-ink-soft)" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.5">
        <path d="M-9 0q5-7 9 0" style={{ animation: "wing 0.45s ease-in-out infinite", transformOrigin: "0 0" }} />
        <path d="M0 0q5-7 9 0" style={{ animation: "wing 0.45s ease-in-out 0.06s infinite", transformOrigin: "0 0" }} />
      </g>
    </g>
  );
}

function Tree({ x, y, s, hue = "var(--color-sage)", delay = 0 }: { x: number; y: number; s: number; hue?: string; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-4 0v-52h8V0Z" fill="#A9805A" />
      <g style={{ animation: `sway 7s ease-in-out ${delay}s infinite`, transformOrigin: "0px -50px" }}>
        <circle cx="0" cy="-72" r="34" fill={hue} />
        <circle cx="-26" cy="-56" r="25" fill={hue} />
        <circle cx="26" cy="-58" r="23" fill={hue} />
        <circle cx="-9" cy="-88" r="21" fill={hue} opacity="0.55" />
        <circle cx="14" cy="-80" r="16" fill="#fff" opacity="0.16" />
      </g>
    </g>
  );
}

/** Simple, warm child figure. Deliberately abstract — shape and colour, not caricature. */
function Child({
  x, y, s, skin, shirt, hair, anim = "",
}: { x: number; y: number; s: number; skin: string; shirt: string; hair: string; anim?: string }) {
  return (
    // Positioning lives on the outer <g>; the animation on an inner one.
    // A CSS transform *replaces* an SVG transform attribute, so animating the
    // same element would snap the figure back to the canvas origin.
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className={anim}>
      <path d="M-9 0v-18h18V0Z" fill={shirt} opacity="0.75" />
      <rect x="-11" y="-34" width="22" height="20" rx="9" fill={shirt} />
      <circle cx="0" cy="-45" r="11" fill={skin} />
      <path d="M-11-47a11 11 0 0 1 22 0q-6-5-11-2-5-3-11 2Z" fill={hair} />
      <circle cx="-4" cy="-45" r="1.5" fill="var(--color-ink)" />
      <circle cx="4" cy="-45" r="1.5" fill="var(--color-ink)" />
        <path d="M-3.5-40q3.5 3 7 0" stroke="var(--color-ink)" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      </g>
    </g>
  );
}

/* ------------------------------------------------------------------ scene */

export default function HeroScene() {
  const ambientRef = useAmbient<HTMLDivElement>();
  const pointerRef = usePointerParallax<HTMLDivElement>();
  const scrollRef = useScrollParallax<HTMLDivElement>();

  return (
    <div ref={ambientRef} className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div ref={pointerRef} className="absolute inset-0">
        <div ref={scrollRef} className="absolute inset-0">
          <svg
            viewBox="0 0 1600 900"
            preserveAspectRatio="xMidYMax slice"
            className="h-full w-full translate-y-[6%] sm:translate-y-0"
          >
            <defs>
              <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#BFE6F7" />
                <stop offset="46%" stopColor="#E4F2F8" />
                <stop offset="100%" stopColor="var(--color-cream)" />
              </linearGradient>
              <radialGradient id="sunGlow">
                <stop offset="0%" stopColor="#FFE9A8" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#FFD066" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#FFD066" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="roof" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF9C82" />
                <stop offset="100%" stopColor="var(--color-coral-deep)" />
              </linearGradient>
              <linearGradient id="win" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFF0C4" />
                <stop offset="100%" stopColor="var(--color-yolk)" />
              </linearGradient>
              <clipPath id="frame"><rect width="1600" height="900" /></clipPath>
            </defs>

            <g clipPath="url(#frame)">
              {/* ---------------------------------------------------- sky */}
              <rect width="1600" height="900" fill="url(#sky)" />

              <Layer depth={-6}>
                <g transform="translate(255 185)">
                  <circle r="190" fill="url(#sunGlow)" className="animate-glow" />
                  <circle r="54" fill="#FFDE8A" />
                  <circle r="54" fill="#FFF3CE" opacity="0.6" />
                </g>
              </Layer>

              {/* faint daytime sparkles */}
              <Layer depth={-10}>
                {[[520, 96], [1180, 74], [1425, 168], [880, 58], [1310, 240], [690, 132]].map(([x, y], i) => (
                  <g key={i} transform={`translate(${x} ${y})`}>
                    <path
                      d="M0 -9q1.6 7.4 9 9-7.4 1.6-9 9-1.6-7.4-9-9 7.4-1.6 9-9Z"
                      fill="#fff"
                      className="animate-twinkle"
                      style={{ animationDelay: `${i * 0.7}s` }}
                    />
                  </g>
                ))}
              </Layer>

              <Layer depth={-14}>
                <Cloud x={-60} y={130} s={2.1} dur={95} delay={-20} o={0.9} />
                <Cloud x={-60} y={255} s={1.5} dur={130} delay={-70} o={0.75} />
                <Cloud x={-60} y={78} s={1.2} dur={160} delay={-110} o={0.6} />
              </Layer>

              <Layer depth={-20}>
                <Bird x={-60} y={210} s={1.6} dur={38} delay={-6} />
                <Bird x={-60} y={238} s={1.2} dur={38} delay={-4.4} />
                <Bird x={-60} y={150} s={1.3} dur={54} delay={-28} />
              </Layer>

              {/* --------------------------------------------------- hills */}
              <Layer depth={10}>
                <path d="M0 640q260-96 520-42t560-16q280-62 520 34V900H0Z" fill="var(--color-sage)" opacity="0.32" />
              </Layer>
              <Layer depth={18}>
                <path d="M0 700q300-84 640-24t960-40V900H0Z" fill="var(--color-sage)" opacity="0.5" />
              </Layer>

              {/* ------------------------------------------ far tree line */}
              <Layer depth={24}>
                <Tree x={120} y={712} s={0.72} hue="#8FBB8B" delay={0.4} />
                <Tree x={1495} y={706} s={0.66} hue="#8FBB8B" delay={1.1} />
                <Tree x={1000} y={700} s={0.5} hue="#9CC297" delay={1.8} />
              </Layer>

              {/* ------------------------------------------------- school */}
              <Layer depth={34}>
                <g transform="translate(560 452)">
                  {/* body */}
                  <rect x="0" y="90" width="330" height="200" rx="16" fill="var(--color-paper)" />
                  <rect x="0" y="90" width="330" height="200" rx="16" fill="none" stroke="var(--color-hairline)" strokeWidth="3" />
                  {/* roof */}
                  <path d="M-26 96 165 6l191 90Z" fill="url(#roof)" />
                  <path d="M-26 96 165 6l191 90" fill="none" stroke="#C9462C" strokeWidth="4" strokeLinejoin="round" opacity="0.35" />
                  {/* flag */}
                  <path d="M165 6V-46" stroke="#A9805A" strokeWidth="5" strokeLinecap="round" />
                  <path d="M167-44q30 6 0 20Z" fill="var(--color-yolk)" className="animate-sway" style={{ transformOrigin: "167px -34px" }} />
                  {/* windows, warm and lit */}
                  {[36, 232].map((wx) => (
                    <g key={wx}>
                      <rect x={wx} y="126" width="62" height="62" rx="10" fill="url(#win)" />
                      <rect x={wx} y="126" width="62" height="62" rx="10" fill="none" stroke="#E4C892" strokeWidth="3" />
                      <path d={`M${wx + 31} 126v62M${wx} 157h62`} stroke="#E4C892" strokeWidth="3" />
                    </g>
                  ))}
                  {/* door */}
                  <path d="M132 290v-84a33 33 0 0 1 66 0v84Z" fill="var(--color-sky)" />
                  <path d="M132 290v-84a33 33 0 0 1 66 0v84" fill="none" stroke="var(--color-sky-deep)" strokeWidth="3.5" />
                  <circle cx="185" cy="250" r="5" fill="var(--color-yolk-deep)" />
                  {/* sign */}
                  <rect x="106" y="102" width="118" height="26" rx="13" fill="var(--color-cream)" stroke="var(--color-hairline)" strokeWidth="2.5" />
                  <path d="M124 115h82" stroke="var(--color-coral)" strokeWidth="7" strokeLinecap="round" opacity="0.6" />
                </g>
              </Layer>

              {/* --------------------------------------- big tree + swing */}
              <Layer depth={46}>
                <g transform="translate(1230 760)">
                  <path d="M-11 0v-150h22V0Z" fill="#A9805A" />
                  <path d="M6-108q56-10 84 4" stroke="#A9805A" strokeWidth="13" strokeLinecap="round" fill="none" />
                  <g style={{ animation: "sway 8s ease-in-out infinite", transformOrigin: "0px -140px" }}>
                    <circle cx="0" cy="-196" r="86" fill="var(--color-sage)" />
                    <circle cx="-66" cy="-158" r="60" fill="var(--color-sage)" />
                    <circle cx="70" cy="-162" r="56" fill="#96BE90" />
                    <circle cx="-20" cy="-240" r="52" fill="#B2D2AB" opacity="0.85" />
                    <circle cx="40" cy="-224" r="30" fill="#fff" opacity="0.18" />
                  </g>
                  {/* swing */}
                  <g style={{ animation: "swing-arc 4.6s ease-in-out infinite", transformOrigin: "82px -104px" }}>
                    <path d="M66-104v72M98-104v72" stroke="#8B6B4A" strokeWidth="3.5" strokeLinecap="round" />
                    <rect x="58" y="-36" width="48" height="10" rx="5" fill="#C08A5A" />
                    <Child x={82} y={-36} s={0.86} skin="#E8B98D" shirt="var(--color-coral)" hair="#4A342A" />
                  </g>
                </g>
              </Layer>

              {/* ------------------------------------------------- ground */}
              <Layer depth={58}>
                <path d="M0 792q400-46 800-14t800-26V900H0Z" fill="#A9CDA0" />
                <path d="M0 830q380-34 800-8t800-20V900H0Z" fill="#93C08C" />
              </Layer>

              {/* ----------------------------------- children, teacher, toys */}
              <Layer depth={72}>
                {/* teacher, kneeling to a child's height */}
                <g transform="translate(430 830)">
                  <path d="M-14 0v-30h28V0Z" fill="var(--color-lilac)" opacity="0.8" />
                  <rect x="-16" y="-56" width="32" height="30" rx="13" fill="var(--color-lilac)" />
                  <circle cx="0" cy="-72" r="15" fill="#D9A579" />
                  <path d="M-15-74a15 15 0 0 1 30 0q-3-9-15-9t-15 9Z" fill="#3C2A24" />
                  <circle cx="-5" cy="-73" r="1.9" fill="var(--color-ink)" />
                  <circle cx="5" cy="-73" r="1.9" fill="var(--color-ink)" />
                  <path d="M-4.5-67q4.5 4 9 0" stroke="var(--color-ink)" strokeWidth="1.7" strokeLinecap="round" fill="none" />
                </g>

                <Child x={498} y={832} s={1.05} skin="#F0C49B" shirt="var(--color-yolk)" hair="#5B3A2E" anim="animate-bob" />
                <Child x={962} y={838} s={1.15} skin="#C98A5E" shirt="var(--color-sky)" hair="#2E2320" />
                <Child x={1030} y={834} s={0.95} skin="#F3D0AE" shirt="var(--color-sage-deep)" hair="#7A4A2C" anim="animate-bob" />

                {/* stacking blocks */}
                <g transform="translate(1080 838)">
                  {[
                    { y: -22, c: "var(--color-coral)", d: "0s" },
                    { y: -44, c: "var(--color-yolk)", d: "0.9s" },
                    { y: -66, c: "var(--color-sky)", d: "1.8s" },
                  ].map((b, i) => (
                    <rect
                      key={i}
                      x="-11" y={b.y} width="22" height="21" rx="5" fill={b.c}
                      className="animate-bob"
                      style={{ animationDelay: b.d, animationDuration: "4.6s" }}
                    />
                  ))}
                </g>

                {/* open book */}
                <g transform="translate(700 856)">
                  <path d="M0 0-44-9v-30l44 8Z" fill="var(--color-cream)" stroke="var(--color-hairline)" strokeWidth="2" />
                  <path d="M0 0 44-9v-30l-44 8Z" fill="#fff" stroke="var(--color-hairline)" strokeWidth="2" />
                  <path d="M-34-24h20M-34-17h16M14-26h20M18-19h16" stroke="var(--color-ink-mute)" strokeWidth="1.8" strokeLinecap="round" opacity="0.5" />
                </g>

                {/* crayons */}
                <g transform="translate(830 848)">
                  {["var(--color-coral)", "var(--color-sage)", "var(--color-lilac)"].map((c, i) => (
                    <g key={i} transform={`translate(${i * 15} 0) rotate(${-16 + i * 15})`}>
                      <rect x="-4" y="-30" width="8" height="26" rx="3" fill={c} />
                      <path d="M-4-30 0-38l4 8Z" fill={c} opacity="0.6" />
                    </g>
                  ))}
                </g>

                {/* ball */}
                <circle cx="1140" cy="852" r="17" fill="var(--color-yolk)" className="animate-bob" style={{ animationDuration: "2.6s" }} />
                <path d="M1123 852h34" stroke="var(--color-coral)" strokeWidth="4" className="animate-bob" style={{ animationDuration: "2.6s" }} />
              </Layer>

              {/* ------------------------- foreground: flowers, butterflies */}
              <Layer depth={92}>
                {[80, 230, 350, 1330, 1450, 1545].map((fx, i) => (
                  <g key={fx} transform={`translate(${fx} ${868 + (i % 3) * 8})`}>
                  <g className="animate-sway" style={{ animationDelay: `${i * 0.5}s` }}>
                    <path d="M0 0v-30" stroke="var(--color-sage-deep)" strokeWidth="3.5" strokeLinecap="round" />
                    {[0, 72, 144, 216, 288].map((a) => (
                      <ellipse key={a} cx="0" cy="-38" rx="5" ry="9" fill={i % 2 ? "var(--color-coral)" : "var(--color-lilac)"} transform={`rotate(${a} 0 -30)`} />
                    ))}
                    <circle cx="0" cy="-30" r="4.5" fill="var(--color-yolk)" />
                  </g>
                  </g>
                ))}

                {[
                  { x: 300, y: 700, d: "0s", c: "var(--color-coral)" },
                  { x: 1390, y: 660, d: "3.1s", c: "var(--color-lilac)" },
                  { x: 175, y: 610, d: "5.4s", c: "var(--color-yolk-deep)" },
                ].map((b, i) => (
                  <g key={i} transform={`translate(${b.x} ${b.y})`}>
                  <g className="animate-flutter" style={{ animationDelay: b.d }}>
                    <ellipse cx="-6" cy="0" rx="7" ry="9" fill={b.c} opacity="0.9" style={{ animation: "wing 0.36s ease-in-out infinite", transformOrigin: "0 0" }} />
                    <ellipse cx="6" cy="0" rx="7" ry="9" fill={b.c} opacity="0.7" style={{ animation: "wing 0.36s ease-in-out 0.05s infinite", transformOrigin: "0 0" }} />
                    <path d="M0-6v12" stroke="var(--color-ink-soft)" strokeWidth="2" strokeLinecap="round" />
                  </g>
                  </g>
                ))}

                {/* grass tufts anchoring the very front */}
                <path d="M0 900q40-52 82 0ZM1500 900q46-58 92 0Z" fill="#7FB077" opacity="0.55" />
              </Layer>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
