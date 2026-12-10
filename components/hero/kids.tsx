import type { ReactNode } from "react";

/**
 * The children in the hero picture.
 *
 * One shared head, four bodies (kneeling, sitting, reading, on the swing).
 * Every figure is drawn around its own origin, which is the spot where it
 * touches the ground or the swing seat, so the scene only has to place it.
 */

type Cut = "curly" | "bob" | "short" | "buns" | "pigtails" | "bun";

type Look = {
  skin: string;
  hair: string;
  cut: Cut;
  /** Laughing: closed eyes and an open smile. */
  joy?: boolean;
};

const INK = "var(--color-ink)";
const SHOE = { fill: "#fff", stroke: "#E3D8C6", strokeWidth: 1.5 };

/** Head, radius 22. `turn` slides the face a few units toward where the child is looking. */
function Head({ x, y, skin, hair, cut, joy = false, turn = 0 }: Look & { x: number; y: number; turn?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* hair that sits behind the face */}
      {cut === "bob" && <rect x="-26" y="-25" width="52" height="47" rx="23" fill={hair} />}
      {cut === "pigtails" && (
        <>
          <ellipse cx="-29" cy="-1" rx="9" ry="13" fill={hair} />
          <ellipse cx="29" cy="-1" rx="9" ry="13" fill={hair} />
        </>
      )}
      {cut === "bun" && <circle cx="-15" cy="-22" r="12" fill={hair} />}
      {cut === "buns" && (
        <>
          <circle cx="-15" cy="-25" r="10.5" fill={hair} />
          <circle cx="15" cy="-25" r="10.5" fill={hair} />
        </>
      )}
      {/* Curls around the crown. Written out rather than computed with sin/cos:
          Node and the browser round those differently, which breaks hydration. */}
      {cut === "curly" &&
        [[-19.6, -4.2], [-14.9, -13.4], [-6.2, -19], [4.2, -19.6], [13.4, -14.9], [19, -6.2]].map(([cx, cy]) => (
          <circle key={cx} cx={cx} cy={cy} r="10" fill={hair} />
        ))}

      <circle r="22" fill={skin} />
      {/* fringe */}
      <path d="M-22.6-3A22.6 22.6 0 0 1 22.6-3Q12-14 0-11.5Q-12-14-22.6-3Z" fill={hair} />
      {cut === "short" && <path d="M-4-22q6-9 13-3" stroke={hair} strokeWidth="5" strokeLinecap="round" fill="none" />}
      {cut === "bob" && <rect x="8" y="-17" width="12" height="5.5" rx="2.75" fill="var(--color-yolk)" transform="rotate(22 14 -14)" />}
      {cut === "pigtails" && (
        <>
          <circle cx="-22" cy="-10" r="3.6" fill="var(--color-yolk)" />
          <circle cx="22" cy="-10" r="3.6" fill="var(--color-yolk)" />
        </>
      )}

      <g transform={`translate(${turn} 0)`}>
        {joy ? (
          <>
            <path d="M-12 3q4-5 8 0M4 3q4-5 8 0" stroke={INK} strokeWidth="2.3" strokeLinecap="round" fill="none" />
            <path d="M-6 9.5q6 8.5 12 0Z" fill="#C2452B" />
          </>
        ) : (
          <>
            <circle cx="-8" cy="3" r="2.7" fill={INK} />
            <circle cx="8" cy="3" r="2.7" fill={INK} />
            <path d="M-5 10.5q5 4.5 10 0" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
          </>
        )}
        <circle cx="-14" cy="10" r="4.6" fill="var(--color-coral)" opacity="0.5" />
        <circle cx="14" cy="10" r="4.6" fill="var(--color-coral)" opacity="0.5" />
      </g>
    </g>
  );
}

type Outfit = Look & { top: string; bottom: string };

/** Kneeling, facing right, peering through a magnifying glass. */
export function KneelingKid({ top, bottom, ...look }: Outfit) {
  return (
    <>
      <rect x="-44" y="-13" width="48" height="13" rx="6.5" fill={look.skin} />
      <ellipse cx="-45" cy="-8" rx="9" ry="8" {...SHOE} />
      <rect x="-22" y="-37" width="43" height="27" rx="13" fill={bottom} />
      <g transform="rotate(14 0 -32)">
        <rect x="-15" y="-75" width="31" height="47" rx="14" fill={top} />
      </g>
      <path d="M14-56q16-2 27 12" stroke={look.skin} strokeWidth="8.5" strokeLinecap="round" fill="none" />
      <Head x={17} y={-95} turn={3} {...look} />
      {/* magnifying glass */}
      <path d="M52-48l-11 9" stroke="#8B6B4A" strokeWidth="6" strokeLinecap="round" />
      <circle cx="63" cy="-58" r="14.5" fill="#fff" fillOpacity="0.55" stroke="var(--color-sky-deep)" strokeWidth="5" />
    </>
  );
}

/** Sitting on the grass with legs out, facing right, one arm reaching forward. */
export function SittingKid({ top, bottom, ...look }: Outfit) {
  return (
    <>
      <rect x="-2" y="-15" width="52" height="13" rx="6.5" fill={look.skin} />
      <ellipse cx="52" cy="-11" rx="8" ry="9.5" {...SHOE} />
      <path d="M-22 0q-3-24 8-33h20q12 7 12 33Z" fill={bottom} />
      <rect x="-15" y="-61" width="31" height="41" rx="14" fill={top} />
      <path d="M10-49q17 4 25 19" stroke={look.skin} strokeWidth="8.5" strokeLinecap="round" fill="none" />
      <Head x={1} y={-81} turn={3} {...look} />
    </>
  );
}

/** Cross-legged, facing us. `children` is whatever is held in the lap. */
export function ReadingKid({ top, bottom, children, ...look }: Outfit & { children?: ReactNode }) {
  return (
    <>
      <ellipse cx="0" cy="-9" rx="37" ry="11.5" fill={bottom} />
      <ellipse cx="-32" cy="-6" rx="9.5" ry="6.5" {...SHOE} />
      <ellipse cx="32" cy="-6" rx="9.5" ry="6.5" {...SHOE} />
      <rect x="-16" y="-59" width="32" height="45" rx="14" fill={top} />
      <path d="M-14-46q-15 8-10 20M14-46q15 8 10 20" stroke={look.skin} strokeWidth="8.5" strokeLinecap="round" fill="none" />
      <Head x={0} y={-81} {...look} />
      {children}
      <circle cx="-25" cy="-27" r="5.5" fill={look.skin} />
      <circle cx="25" cy="-27" r="5.5" fill={look.skin} />
    </>
  );
}

/** Standing, facing us. Used for the child who comes to the school door. */
export function StandingKid({ top, ...look }: Look & { top: string }) {
  return (
    <>
      <rect x="-15" y="-46" width="30" height="46" rx="13" fill={top} />
      <Head x={0} y={-63} {...look} />
    </>
  );
}

/** On the swing. Origin is the middle of the seat; the ropes are 22 units either side. */
export function SwingKid({ top, ...look }: Look & { top: string }) {
  return (
    <>
      <rect x="-11" y="2" width="9" height="27" rx="4.5" fill={look.skin} />
      <rect x="2" y="2" width="9" height="27" rx="4.5" fill={look.skin} />
      <ellipse cx="-7" cy="31" rx="7" ry="5" {...SHOE} />
      <ellipse cx="7" cy="31" rx="7" ry="5" {...SHOE} />
      <path d="M-17 5q-3-24 6-35h22q9 11 6 35Z" fill={top} />
      <path d="M-10-26L-22-50M10-26L22-50" stroke={look.skin} strokeWidth="7" strokeLinecap="round" />
      <g transform="translate(0 -50) scale(0.86)">
        <Head x={0} y={0} {...look} />
      </g>
    </>
  );
}

/**
 * Walking to the right. `stride` is how far the legs are swung, in degrees
 * either way, so the caller can tie the walk to real movement instead of
 * looping it. `pack` adds a school bag.
 */
export function WalkingKid({ top, bottom, stride = 0, pack = false, ...look }: Outfit & { stride?: number; pack?: boolean }) {
  const leg = (deg: number) => (
    <g transform={`rotate(${deg.toFixed(1)} 0 -32)`}>
      <rect x="-5.5" y="-34" width="11" height="32" rx="5.5" fill={look.skin} />
      <ellipse cx="3" cy="-2" rx="9" ry="5.5" {...SHOE} />
    </g>
  );
  const arm = (deg: number) => (
    <g transform={`rotate(${deg.toFixed(1)} 0 -60)`}>
      <rect x="-4.5" y="-62" width="9" height="27" rx="4.5" fill={look.skin} />
    </g>
  );
  return (
    <>
      {arm(stride * 0.9)}
      {leg(-stride)}
      {pack && <rect x="-25" y="-66" width="15" height="28" rx="7" fill="var(--color-coral-deep)" />}
      {leg(stride)}
      <rect x="-14" y="-44" width="28" height="18" rx="9" fill={bottom} />
      <rect x="-15" y="-70" width="30" height="36" rx="13" fill={top} />
      {arm(-stride * 0.9)}
      <Head x={2} y={-90} turn={3} {...look} />
    </>
  );
}

/**
 * A grown-up kneeling down to a child's height, facing right, one hand
 * offered. Deliberately the same construction as the children, only longer in
 * the body, so teachers and pupils read as one family of figures.
 */
export function KneelingAdult({ top, bottom, ...look }: Outfit) {
  return (
    <>
      <rect x="-54" y="-15" width="60" height="15" rx="7.5" fill={bottom} />
      <ellipse cx="-56" cy="-8" rx="10" ry="8" {...SHOE} />
      <rect x="-26" y="-43" width="52" height="31" rx="15" fill={bottom} />
      <rect x="-18" y="-100" width="37" height="64" rx="16" fill={top} />
      <path d="M13-80q24 6 36 25" stroke={top} strokeWidth="11.5" strokeLinecap="round" fill="none" />
      <circle cx="51" cy="-53" r="6.5" fill={look.skin} />
      <g transform="translate(4 -123) scale(1.08)">
        <Head x={0} y={0} turn={3} {...look} />
      </g>
    </>
  );
}
