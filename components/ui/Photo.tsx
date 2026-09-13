"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Photograph with a designed fallback.
 *
 * If the file isn't present (the school hasn't supplied photography yet) we
 * render an illustrated tile in the brand palette rather than a broken image
 * or a generic stock photo. The fallback is deterministic per `seed`, so the
 * gallery composition stays stable between renders.
 */
export default function Photo({
  src,
  alt,
  seed = 0,
  sizes,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  seed?: number;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) return <Illustrated seed={seed} label={alt} className={className} />;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      className={`object-cover ${className}`}
      onError={() => setFailed(true)}
    />
  );
}

const PAIRS = [
  ["var(--color-coral-50)", "var(--color-coral)"],
  ["var(--color-sky-50)", "var(--color-sky)"],
  ["var(--color-sage-50)", "var(--color-sage)"],
  ["var(--color-yolk-50)", "var(--color-yolk)"],
  ["#F1ECFB", "var(--color-lilac)"],
];

function Illustrated({ seed, label, className }: { seed: number; label: string; className?: string }) {
  const [bg, fg] = PAIRS[seed % PAIRS.length];
  const r = (n: number) => ((seed + 1) * 9301 + n * 49297) % 233280 / 233280;

  return (
    <div className={`absolute inset-0 ${className}`} style={{ background: bg }} role="img" aria-label={label}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <circle cx={60 + r(1) * 280} cy={50 + r(2) * 60} r={26 + r(3) * 18} fill={fg} opacity="0.5" />
        <path d="M0 210q90-40 200-8t200-22v120H0Z" fill={fg} opacity="0.42" />
        <path d="M0 248q110-30 200-4t200-16v72H0Z" fill={fg} opacity="0.65" />
        {[0, 1, 2].map((k) => {
          const x = 90 + k * 110 + r(k + 4) * 26;
          return (
            <g key={k} transform={`translate(${x} 246)`} opacity="0.85">
              <rect x="-11" y="-30" width="22" height="30" rx="10" fill="#fff" opacity="0.9" />
              <circle cx="0" cy="-40" r="11" fill="#fff" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
