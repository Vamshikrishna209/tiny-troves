/**
 * Trees, hedges and flowers shared by the illustrated scenes (the hero and the
 * Programs journey). Each is drawn around the point where it meets the ground.
 */

export const BARK = "#A8703F";

export function Tree({ x, y, s, hue = "var(--color-sage)", delay = 0 }: { x: number; y: number; s: number; hue?: string; delay?: number }) {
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
export function Bush({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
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
export function Flower({ x, y, kind, delay, s = 1 }: { x: number; y: number; kind: "daisy" | "buttercup"; delay: number; s?: number }) {
  const petal = kind === "daisy" ? "#fff" : "var(--color-yolk)";
  const heart = kind === "daisy" ? "var(--color-yolk)" : "var(--color-yolk-deep)";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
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

/** A plump white cloud, about 92 wide before scaling. */
export function Cloud({ x, y, s = 1, o = 1 }: { x: number; y: number; s?: number; o?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <path d="M0 26c-11 0-20-8-20-18S-11-10 0-10c3-11 13-19 25-19 13 0 24 9 26 21 12 1 21 10 21 21 0 12-10 21-22 21H0Z" fill="#fff" />
    </g>
  );
}

/**
 * The school, as it looks in the hero: cream walls, coral roof with a pale
 * eave, lit windows, blue door, yellow flag. Drawn around the middle of its
 * doorstep, 330 wide before scaling. Every colour can be overridden, which is
 * how the closing scene takes it from morning to night; `glow` dims or lights
 * the windows.
 */
export function Schoolhouse({
  x, y, s = 1,
  wall = "#FFF7E8", trim = "#F1DFC2",
  roof = "#F8775A", eave = "#FFC4B1",
  glass = "var(--color-yolk)", frame = "#F2B632",
  door = "var(--color-sky)", doorTrim = "var(--color-sky-deep)",
  glow = 1, flag = true,
}: {
  x: number; y: number; s?: number;
  wall?: string; trim?: string; roof?: string; eave?: string;
  glass?: string; frame?: string; door?: string; doorTrim?: string;
  glow?: number; flag?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-165" y="-200" width="330" height="200" rx="16" fill={wall} stroke={trim} strokeWidth="3" />
      <path d="M-191-194 0-284l191 90Z" fill={roof} />
      <path d="M-185-197h370" stroke={eave} strokeWidth="7" strokeLinecap="round" />
      {flag && (
        <>
          <path d="M0-284v-52" stroke={BARK} strokeWidth="5" strokeLinecap="round" />
          <path d="M2-334q30 6 0 20Z" fill="var(--color-yolk)" className="animate-sway" style={{ transformOrigin: "2px -324px" }} />
        </>
      )}
      {[-129, 67].map((wx) => (
        <g key={wx}>
          <rect x={wx} y="-164" width="62" height="62" rx="10" fill={glass} style={{ opacity: glow, transition: "opacity 200ms linear" }} />
          <rect x={wx} y="-164" width="62" height="62" rx="10" fill="none" stroke={frame} strokeWidth="3.5" />
          <path d={`M${wx + 31}-164v62M${wx}-133h62`} stroke={frame} strokeWidth="3.5" />
        </g>
      ))}
      <path d="M-33 0v-84a33 33 0 0 1 66 0V0Z" fill={door} stroke={doorTrim} strokeWidth="3.5" />
      <circle cx="20" cy="-40" r="5" fill="var(--color-yolk-deep)" />
    </g>
  );
}
