"use client";

import { useSectionProgress } from "@/lib/hooks";
import { frame, mixHex } from "@/lib/color";
import { daySteps } from "@/lib/content";

export default function ADay() {
  const [ref, progress] = useSectionProgress<HTMLDivElement>();
  const [i, t] = frame(progress, daySteps.length);
  const a = daySteps[i];
  const b = daySteps[Math.min(i + 1, daySteps.length - 1)];

  const top = mixHex(a.sky[0], b.sky[0], t);
  const bottom = mixHex(a.sky[1], b.sky[1], t);
  const sun = a.sun + (b.sun - a.sun) * t;

  // Sun travels a shallow arc across the sky.
  const sunX = 6 + sun * 88;
  const sunY = 30 - Math.sin(sun * Math.PI) * 20;
  const active = Math.round(i + t);

  return (
    <section ref={ref} className="relative" style={{ height: `${daySteps.length * 50 + 90}vh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* ------------------------------------------------------- sky */}
        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${top} 0%, ${bottom} 74%)` }} />

        {/* sun / warmth */}
        <div
          className="absolute h-[26vmin] w-[26vmin] rounded-full"
          style={{
            left: `${sunX}%`,
            top: `${sunY}%`,
            transform: "translate(-50%, -50%)",
            background: `radial-gradient(circle, rgba(255,235,170,0.95) 0%, rgba(255,208,102,0.42) 40%, rgba(255,208,102,0) 72%)`,
          }}
        />
        <div
          className="absolute h-[7vmin] w-[7vmin] rounded-full bg-[#FFE49A]"
          style={{ left: `${sunX}%`, top: `${sunY}%`, transform: "translate(-50%, -50%)" }}
        />

        {/* --------------------------------------------- landscape base */}
        <svg viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-[52%] w-full" aria-hidden="true">
          <path d="M0 190q300-70 720-16t720-34V420H0Z" fill="var(--color-sage)" opacity="0.34" />
          <path d="M0 250q340-58 720-6t720-28V420H0Z" fill="var(--color-sage)" opacity="0.6" />
          <g transform="translate(720 262)">
            <rect x="-96" y="-52" width="192" height="112" rx="14" fill="var(--color-paper)" opacity="0.96" />
            <path d="M-112-52 0-118l112 66Z" fill="var(--color-coral-deep)" opacity="0.9" />
            {[-62, 26].map((x) => (
              <rect key={x} x={x} y="-28" width="38" height="38" rx="8"
                fill="var(--color-yolk)"
                style={{ opacity: 0.35 + sun * 0.65, transition: "opacity 200ms linear" }} />
            ))}
            <path d="M-19 60V16a19 19 0 0 1 38 0v44Z" fill="var(--color-sky-deep)" opacity="0.85" />
          </g>
          {/* trees either side, so the school isn't stranded in open field */}
          {[[430, 330, 0.85], [1010, 336, 0.72], [230, 342, 0.55]].map(([x, y, sc], k) => (
            <g key={k} transform={`translate(${x} ${y}) scale(${sc})`}>
              <path d="M-6 0v-48h12V0Z" fill="#A9805A" opacity="0.9" />
              <g className="animate-sway" style={{ transformOrigin: "0px -44px", animationDelay: `${k * 0.7}s` }}>
                <circle cx="0" cy="-68" r="34" fill="#8FBB8B" />
                <circle cx="-24" cy="-50" r="23" fill="#96BE90" />
                <circle cx="24" cy="-52" r="21" fill="#A3C89C" />
              </g>
            </g>
          ))}
          <path d="M0 330q360-40 720 0t720-8V420H0Z" fill="#8FBE88" />
        </svg>

        {/* evening stars fade in on the last step */}
        <div className="pointer-events-none absolute inset-0" style={{ opacity: Math.max(0, (sun - 0.72) / 0.28) }}>
          {[[14, 16], [31, 9], [58, 20], [73, 11], [88, 24], [45, 6], [22, 27]].map(([x, y], k) => (
            <span key={k} className="absolute h-1.5 w-1.5 rounded-full bg-white animate-twinkle"
              style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${k * 0.5}s` }} />
          ))}
        </div>

        {/* ------------------------------------------------------ copy */}
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-5 sm:px-8">
          {/* Section label doubles as the h2 so the outline never skips a level. */}
          <h2 className="mb-3 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">
            A day at Tiny Troves
          </h2>

          <div className="max-w-[34rem] rounded-[2rem] border border-white/60 bg-cream/82 p-6 backdrop-blur-md lift-lg sm:p-8">
            <div key={active} style={{ animation: "day-in 620ms var(--ease-soft) both" }}>
              <p className="font-display text-[0.95rem] font-semibold uppercase tracking-[0.12em] text-coral-deep">
                {daySteps[active].kicker}
              </p>
              <p className="mt-1 font-display text-[2.05rem] leading-none text-ink">
                {daySteps[active].time}
              </p>
              <h3 className="mt-3 font-display text-[1.5rem] text-ink">{daySteps[active].title}</h3>
              <p className="mt-2.5 text-[0.97rem] leading-relaxed text-ink-soft">
                {daySteps[active].body}
              </p>
            </div>
          </div>

          {/* timeline rail */}
          <ol className="mt-7 flex max-w-[34rem] items-center gap-1.5" aria-label="Daily schedule">
            {daySteps.map((s, k) => (
              <li key={s.time} className="group flex-1">
                <span
                  className="block h-1.5 w-full rounded-full transition-all duration-500"
                  style={{ background: k <= active ? "var(--color-coral)" : "rgba(255,255,255,0.6)" }}
                />
                <span className="mt-2 block text-[0.75rem] font-semibold uppercase tracking-wide text-ink-soft opacity-80 sm:text-[0.8rem]">
                  {s.time.split(" ")[0]}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <style>{`
        @keyframes day-in {
          from { opacity: 0; transform: translate3d(0, 16px, 0); }
          to   { opacity: 1; transform: none; }
        }
      `}</style>
    </section>
  );
}
