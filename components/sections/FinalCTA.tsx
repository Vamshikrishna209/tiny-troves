"use client";

import { Arrow, Button } from "@/components/ui/Button";
import { useVisitDialog } from "@/components/ui/VisitDialog";
import { useEffect, useRef } from "react";
import { registerNavSurface, unregisterNavSurface } from "@/lib/navSurface";
import { useSectionProgress } from "@/lib/hooks";
import { frame, mixHex } from "@/lib/color";
import { Schoolhouse } from "@/components/art/Scenery";
import Eyebrow from "@/components/ui/Eyebrow";

/** Four times of day. The page opened in the morning; it closes under stars. */
const SKY = [
  { top: "#B5E3FB", bottom: "#FFF3DC", label: "morning" },
  { top: "#6FC6F1", bottom: "#EAF5FB", label: "afternoon" },
  { top: "#EE9A72", bottom: "#FFD9A6", label: "evening" },
  { top: "#131E42", bottom: "#2C3A6B", label: "night" },
];

export default function FinalCTA() {
  const [ref, progress] = useSectionProgress<HTMLDivElement>();
  const { open } = useVisitDialog();
  const stickyRef = useRef<HTMLDivElement>(null);

  const [i, t] = frame(progress, SKY.length);
  const top = mixHex(SKY[i].top, SKY[Math.min(i + 1, 3)].top, t);
  const bottom = mixHex(SKY[i].bottom, SKY[Math.min(i + 1, 3)].bottom, t);

  // 0 → 1 across the whole arc, used to drive everything else.
  const day = (i + t) / (SKY.length - 1);

  const night = Math.max(0, (day - 0.6) / 0.4);      // stars, moon, window glow
  const sunT = Math.min(1, day / 0.78);               // sun's arc, then it sets
  const sunX = 12 + sunT * 76;
  const sunY = 62 - Math.sin(sunT * Math.PI) * 46;

  const ink = mixHex("#33302B", "#FFF6E4", Math.min(1, night * 1.3));
  const inkSoft = mixHex("#5C544A", "#E6DCC8", Math.min(1, night * 1.3));

  useEffect(() => {
    registerNavSurface("final-cta", stickyRef.current, night > 0.45);
    return () => unregisterNavSurface("final-cta");
  }, [night]);

  return (
    <section ref={ref} className="relative" style={{ height: "260vh" }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden" ref={stickyRef}>
        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${top} 0%, ${bottom} 78%)` }} />

        {/* stars */}
        <div className="pointer-events-none absolute inset-0" style={{ opacity: night }}>
          {STARS.map(([x, y, s], k) => (
            <span
              key={k}
              className="absolute rounded-full bg-white animate-twinkle"
              style={{ left: `${x}%`, top: `${y}%`, width: s, height: s, animationDelay: `${(k % 7) * 0.45}s` }}
            />
          ))}
        </div>

        {/* sun, then moon */}
        <div
          className="absolute rounded-full"
          style={{
            left: `${sunX}%`, top: `${sunY}%`,
            width: "9vmin", height: "9vmin",
            transform: "translate(-50%,-50%)",
            background: mixHex("#FFDB70", "#FF9A6B", Math.min(1, sunT * 1.1)),
            boxShadow: `0 0 14vmin 6vmin ${mixHex("#FFDB70", "#FF8A5B", sunT)}55`,
            opacity: 1 - night,
          }}
        />
        <div
          className="absolute right-[16%] top-[16%] rounded-full bg-[#FFF6E0]"
          style={{
            width: "6.5vmin", height: "6.5vmin",
            opacity: night,
            transform: `translateY(${(1 - night) * 40}px)`,
            boxShadow: "0 0 9vmin 3vmin rgba(255,246,224,0.22)",
          }}
        >
          <span className="absolute right-[14%] top-[16%] h-[34%] w-[34%] rounded-full bg-[#F0E3C6] opacity-60" />
          <span className="absolute bottom-[22%] left-[20%] h-[22%] w-[22%] rounded-full bg-[#F0E3C6] opacity-45" />
        </div>

        {/* ------------------------------------------------- the school */}
        <svg viewBox="0 0 1440 460" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-[52%] w-full" aria-hidden="true">
          <path d="M0 210q320-72 720-18t720-40V460H0Z" fill={mixHex("#D9F3C5", "#2E3C66", night)} />
          <path d="M0 268q340-58 720-8t720-30V460H0Z" fill={mixHex("#C5ECAA", "#26325A", night)} />

          {/* trees */}
          {[[150, 316, 1], [1290, 322, 0.9], [340, 330, 0.6]].map(([x, y, s], k) => (
            <g key={k} transform={`translate(${x} ${y}) scale(${s})`}>
              <path d="M-7 0v-56h14V0Z" fill={mixHex("#A8703F", "#1B2447", night)} />
              <g className="animate-sway" style={{ transformOrigin: "0px -50px", animationDelay: `${k * 0.8}s` }}>
                <circle cx="0" cy="-78" r="40" fill={mixHex("#86D46E", "#243158", night)} />
                <circle cx="-28" cy="-58" r="27" fill={mixHex("#76C95F", "#26345C", night)} />
                <circle cx="28" cy="-60" r="25" fill={mixHex("#A9E58F", "#2A3963", night)} />
              </g>
            </g>
          ))}

          {/* the same school as the hero; its colours follow the sky into night */}
          <Schoolhouse
            x={720} y={382} s={0.6}
            wall={mixHex("#FFF7E8", "#2B3765", night)}
            trim={mixHex("#F1DFC2", "#3A4780", night)}
            roof={mixHex("#F8775A", "#1D2750", night)}
            eave={mixHex("#FFC4B1", "#2E3C6E", night)}
            glass={mixHex("#FFC933", "#FFC44D", night)}
            frame={mixHex("#F2B632", "#E7A93A", night)}
            door={mixHex("#62C2F2", "#F5A300", night)}
            doorTrim={mixHex("#1590D1", "#C98200", night)}
            glow={0.55 + night * 0.45}
            flag={false}
          />
          {/* porch lamp */}
          <circle cx="720" cy="300" r="6" fill="#FFE38A" style={{ opacity: night }} />
          <circle cx="720" cy="300" r="18" fill="#FFE38A" style={{ opacity: night * 0.24 }} />

          <path d="M0 386q360-36 720 0t720-10V460H0Z" fill={mixHex("#9FDD82", "#1F2A4E", night)} />
          <path d="M696 384c-6 20 38 26 22 76h110c-16-34 30-46-74-76Z" fill={mixHex("#FBEBCB", "#2A3660", night)} />
        </svg>

        {/* fireflies, only after dusk */}
        <div className="pointer-events-none absolute inset-0" style={{ opacity: night }}>
          {[[22, 72], [34, 80], [68, 74], [79, 82], [56, 86]].map(([x, y], k) => (
            <span key={k} className="absolute h-1.5 w-1.5 rounded-full bg-[#FFE38A] animate-flutter"
              style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${k * 1.5}s`, boxShadow: "0 0 8px 3px rgba(255,233,168,0.55)" }} />
          ))}
        </div>

        {/* --------------------------------------------------------- copy */}
        <div className="relative mx-auto flex h-full max-w-4xl flex-col items-center justify-center px-5 text-center sm:px-8">
          <Eyebrow tone="yolk" dark={night > 0.45} className="mb-5">
            {SKY[Math.round(day * 3)].label}
          </Eyebrow>

          <h2 className="text-title" style={{ color: ink }}>
            Every big journey
            <br />
            <span className="italic" style={{ color: mixHex("#EC4F2C", "#FFC933", Math.min(1, night * 1.3)) }}>begins with a little step.</span>
          </h2>

          <p className="text-lede mx-auto mt-6 max-w-[40ch]" style={{ color: inkSoft }}>
            Come see where your child&apos;s next little adventure begins.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button onClick={open}>
              Book a Visit <Arrow />
            </Button>
            <Button href="#contact" variant="secondary">
              Find us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

const STARS: [number, number, number][] = [
  [8, 12, 3], [16, 26, 2], [24, 8, 2.5], [33, 20, 2], [41, 11, 3],
  [49, 24, 2], [57, 9, 2.5], [64, 19, 3], [72, 7, 2], [80, 22, 2.5],
  [88, 13, 3], [94, 28, 2], [12, 38, 2], [28, 34, 2.5], [46, 36, 2],
  [68, 33, 2.5], [84, 39, 2], [37, 46, 2], [59, 44, 2.5], [76, 48, 2],
];
