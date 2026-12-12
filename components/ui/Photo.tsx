"use client";

import Image from "next/image";
import { useState } from "react";
import { BARK, Bush, Cloud, Flower, Tree } from "@/components/art/Scenery";
import { KneelingKid, ReadingKid, SittingKid, WalkingKid } from "@/components/hero/kids";

/**
 * Photograph with a designed fallback.
 *
 * If there is no photo for a slot (`src` omitted) or the file fails to load, we
 * render an illustrated tile rather than a broken image or a generic stock
 * photo: a small scene in the same style as the hero, with the same children.
 * Pass `scene` to choose what is happening in it; otherwise one is picked from
 * `seed`, so the composition stays stable between renders.
 */
export default function Photo({
  src,
  alt,
  seed = 0,
  scene,
  sizes,
  priority = false,
  position,
  className = "",
}: {
  src?: string | null;
  alt: string;
  seed?: number;
  scene?: Scene;
  sizes: string;
  priority?: boolean;
  /** CSS object-position for the crop, e.g. "30% 50%". Defaults to centre. */
  position?: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) return <Illustrated seed={seed} scene={scene} label={alt} className={className} />;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      className={`object-cover ${className}`}
      style={position ? { objectPosition: position } : undefined}
      onError={() => setFailed(true)}
    />
  );
}

export type Scene = "paint" | "friends" | "story" | "explore" | "play" | "stage" | "table";
const SCENES: Scene[] = ["friends", "story", "paint", "explore", "play", "stage", "table"];

/** A small cast, so neighbouring tiles don't show the same child twice. */
const CAST = [
  { skin: "#F3C9A5", hair: "#7A4A2C", cut: "bob",      top: "var(--color-lilac)", bottom: "var(--color-lilac)" },
  { skin: "#B97A4E", hair: "#3A2A22", cut: "curly",    top: "var(--color-yolk)",  bottom: "#4C8EDB" },
  { skin: "#F0C49B", hair: "#5B3A2E", cut: "short",    top: "var(--color-sky)",   bottom: "#3D6FB8" },
  { skin: "#A8683F", hair: "#2E2320", cut: "buns",     top: "#FF8DB4",            bottom: "#F2639B" },
  { skin: "#F3C9A5", hair: "#4A342A", cut: "pigtails", top: "var(--color-coral)", bottom: "var(--color-coral-deep)" },
] as const;

function Illustrated({ seed, scene, label, className }: { seed: number; scene?: Scene; label: string; className?: string }) {
  const which = scene ?? SCENES[seed % SCENES.length];
  const a = CAST[seed % CAST.length];
  const b = CAST[(seed + 2) % CAST.length];
  const sunLeft = seed % 2 === 0;

  return (
    <div
      className={`absolute inset-0 ${className}`}
      style={{ background: "linear-gradient(180deg, #B5E3FB 0%, #DDF2FE 55%, #F6FBFF 100%)" }}
      role="img"
      aria-label={label}
    >
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" className="h-full w-full">
        {/* sky */}
        <circle cx={sunLeft ? 70 : 330} cy="84" r="40" fill="#FFE38A" opacity="0.45" />
        <circle cx={sunLeft ? 70 : 330} cy="84" r="21" fill="#FFDE8A" />
        <Cloud x={sunLeft ? 250 : 70} y={92} s={0.8} />
        <Cloud x={sunLeft ? 150 : 210} y={128} s={0.5} o={0.9} />

        {/* land */}
        <path d="M0 184q90-40 200-8t200-22v146H0Z" fill="#D9F3C5" />
        <Tree x={sunLeft ? 356 : 44} y={206} s={0.62} delay={0.4} />
        <Tree x={sunLeft ? 40 : 362} y={212} s={0.44} hue="#93D67C" delay={1.2} />
        <path d="M0 222q110-30 200-4t200-16v98H0Z" fill="#B3E697" />
        <path d="M0 268q100-14 200-4t200-8v44H0Z" fill="#9FDD82" />

        {/* what is happening */}
        <g transform="translate(200 270)">
          {which === "friends" && (
            <>
              <g transform="translate(-62 0)"><SittingKid {...a} joy /></g>
              <rect x="-24" y="-22" width="22" height="22" rx="5.5" fill="var(--color-coral)" />
              <rect x="0" y="-22" width="22" height="22" rx="5.5" fill="var(--color-yolk)" />
              <rect x="-12" y="-44" width="22" height="22" rx="5.5" fill="var(--color-sky)" />
              <g transform="translate(62 0) scale(-1 1)"><SittingKid {...b} /></g>
            </>
          )}

          {which === "table" && (
            <>
              <g transform="translate(-70 0)"><SittingKid {...a} /></g>
              <g transform="translate(70 0) scale(-1 1)"><SittingKid {...b} joy /></g>
              {/* a low table, set for lunch */}
              <path d="M-26 0v-26M26 0v-26" stroke={BARK} strokeWidth="5" strokeLinecap="round" />
              <rect x="-38" y="-34" width="76" height="9" rx="4.5" fill="#C98B52" />
              <path d="M-28-34a11 11 0 0 0 22 0Z" fill="#fff" stroke="#E3D8C6" strokeWidth="1.5" />
              <path d="M6-34a11 11 0 0 0 22 0Z" fill="#fff" stroke="#E3D8C6" strokeWidth="1.5" />
              <circle cx="-17" cy="-38" r="5" fill="var(--color-coral)" />
              <circle cx="17" cy="-38" r="5" fill="var(--color-sage)" />
            </>
          )}

          {which === "story" && (
            <ReadingKid {...a} joy>
              <g transform="translate(0 -18) scale(0.66)">
                <path d="M0 0-44-9v-30l44 8Z" fill="var(--color-sky)" stroke="var(--color-sky-deep)" strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M0 0 44-9v-30l-44 8Z" fill="var(--color-sky)" stroke="var(--color-sky-deep)" strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M22-33l3 6.4 7 .8-5.2 4.8 1.4 6.9-6.2-3.5-6.2 3.5 1.4-6.9-5.2-4.8 7-.8Z" fill="var(--color-yolk)" />
              </g>
            </ReadingKid>
          )}

          {which === "paint" && (
            <>
              <g transform="translate(46 0)">
                <path d="M-22 0-9-66M22 0 9-66M0-28V0" stroke={BARK} strokeWidth="4.5" strokeLinecap="round" />
                <rect x="-28" y="-76" width="56" height="48" rx="6" fill="#fff" stroke="#F1DFC2" strokeWidth="2.5" />
                <circle cx="-11" cy="-60" r="8" fill="var(--color-yolk)" />
                <path d="M-20-40q10-13 20-4t20-9" stroke="var(--color-coral)" strokeWidth="4.5" strokeLinecap="round" fill="none" />
                <path d="M5-64q9-5 14 2" stroke="var(--color-sky)" strokeWidth="4.5" strokeLinecap="round" fill="none" />
              </g>
              <g transform="translate(-34 0)"><WalkingKid {...a} stride={16} joy /></g>
              <rect x="88" y="-13" width="13" height="13" rx="3" fill="var(--color-sky)" />
              <rect x="103" y="-10" width="12" height="10" rx="3" fill="var(--color-coral)" />
            </>
          )}

          {which === "explore" && (
            <>
              <g transform="translate(-40 0)"><KneelingKid {...a} /></g>
              <g transform="translate(52 0)">
                <path d="M0 0v-34" stroke="var(--color-sage-deep)" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M0-13q-13-2-15-13q13 0 15 13ZM0-9q13-2 15-13q-13 0-15 13Z" fill="#69C356" />
                <circle cx="1" cy="-40" r="8" fill="#F0432E" />
                <path d="M1-48v16" stroke="var(--color-ink)" strokeWidth="1.4" />
                <circle cx="-2.5" cy="-42" r="1.5" fill="var(--color-ink)" />
                <circle cx="4.5" cy="-38" r="1.5" fill="var(--color-ink)" />
                <circle cx="1" cy="-48" r="3.2" fill="var(--color-ink)" />
              </g>
            </>
          )}

          {which === "play" && (
            <>
              <g transform="translate(-36 0)"><WalkingKid {...a} stride={22} joy /></g>
              <circle cx="40" cy="-30" r="15" fill="var(--color-yolk)" />
              <path d="M25-30h30" stroke="var(--color-coral)" strokeWidth="4" />
              <ellipse cx="40" cy="0" rx="13" ry="3" fill="#7CCB66" />
              <Bush x={112} y={6} s={0.5} />
            </>
          )}

          {which === "stage" && (
            <>
              {/* bunting, a low stage, one performer */}
              <path d="M-120-150q120 34 240 0" stroke={BARK} strokeWidth="2.5" fill="none" />
              {[-90, -54, -18, 18, 54, 90].map((bx, k) => (
                <path
                  key={bx}
                  d={`M${bx - 9} ${-142 + Math.abs(bx) * -0.02 + (1 - Math.abs(bx) / 120) * 14}h18l-9 16Z`}
                  fill={["var(--color-coral)", "var(--color-yolk)", "var(--color-sky)"][k % 3]}
                />
              ))}
              <rect x="-70" y="-16" width="140" height="18" rx="7" fill="var(--color-lilac)" />
              <rect x="-70" y="-16" width="140" height="6" rx="3" fill="#D3C4FB" />
              <g transform="translate(0 -16)"><WalkingKid {...a} stride={0} joy /></g>
            </>
          )}
        </g>

        {/* front */}
        <Flower x={sunLeft ? 42 : 352} y={296} kind="daisy" delay={0} s={0.6} />
        <Flower x={sunLeft ? 346 : 60} y={298} kind="buttercup" delay={0.7} s={0.6} />
      </svg>
    </div>
  );
}
