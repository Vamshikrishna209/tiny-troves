"use client";

import Photo from "@/components/ui/Photo";
import { useSectionProgress, useMediaQuery } from "@/lib/hooks";
import { gallery } from "@/lib/gallery";
import Eyebrow from "@/components/ui/Eyebrow";

const WIDTH: Record<string, string> = {
  sm: "w-[62vw] sm:w-[27vw] lg:w-[19vw]",
  md: "w-[74vw] sm:w-[34vw] lg:w-[25vw]",
  lg: "w-[86vw] sm:w-[42vw] lg:w-[32vw]",
};
/** Tile widths in vw per breakpoint (mirrors WIDTH above) plus the rail gap, used to size the scroll travel. */
const VW = {
  mobile: { sm: 62, md: 74, lg: 86, gap: 4.3 },
  tablet: { sm: 27, md: 34, lg: 42, gap: 2.4 },
  desktop: { sm: 19, md: 25, lg: 32, gap: 1.7 },
} as const;
const HEIGHT: Record<string, string> = {
  sm: "h-[34vh] sm:h-[42vh]",
  md: "h-[44vh] sm:h-[54vh]",
  lg: "h-[52vh] sm:h-[64vh]",
};

/**
 * Vertical scroll drives a horizontal rail. Tiles sit at three different
 * heights and drift at slightly different speeds, so the wall never reads as
 * a grid — which is precisely what the brief asked us to avoid.
 */
export default function Gallery() {
  const [ref, progress] = useSectionProgress<HTMLDivElement>();
  const isTablet = useMediaQuery("(min-width: 640px)");
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  // How far the rail must travel so the last tile clears the viewport
  // (rail has 7vw padding each side).
  const w = isDesktop ? VW.desktop : isTablet ? VW.tablet : VW.mobile;
  const railWidth = gallery.reduce((sum, g) => sum + w[g.span], 0) + w.gap * (gallery.length - 1);
  const travel = Math.max(0, railWidth + 14 - 100);
  const x = -progress * travel;

  const activeIndex = Math.min(
    gallery.length - 1,
    Math.floor(progress * gallery.length)
  );
  const activeCategory = gallery[activeIndex].category;

  return (
    <section id="gallery" ref={ref} className="relative" style={{ height: `${Math.max(300, gallery.length * 30)}vh` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden bg-paper pt-16 sm:pt-0">
        {/* heading */}
        <div className="mx-auto w-full max-w-7xl px-5 pb-6 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow tone="yolk" className="mb-3">Gallery</Eyebrow>
              <h2 className="font-display text-[clamp(1.9rem,1.2rem+2.4vw,3rem)] leading-none text-ink">
                Ordinary mornings,
                <span className="italic text-coral-deep"> mostly.</span>
              </h2>
            </div>
            <p
              key={activeCategory}
              className="rounded-full bg-white px-4 py-2 font-display text-[0.9rem] text-ink lift-sm"
              style={{ animation: "cat-in 460ms var(--ease-soft) both" }}
            >
              {activeCategory}
            </p>
          </div>
        </div>

        {/* rail */}
        <div
          className="flex items-center gap-4 px-[7vw] sm:gap-6"
          style={{
            transform: `translate3d(${x}vw, 0, 0)`,
            transition: "transform 180ms linear",
            willChange: "transform",
          }}
        >
          {gallery.map((shot, i) => {
            // Alternate vertical offset — the drift that kills the grid feel.
            const lift = i % 3 === 0 ? -22 : i % 3 === 1 ? 16 : -6;
            return (
              <figure
                key={shot.src}
                className={`group relative shrink-0 overflow-hidden rounded-[1.75rem] bg-sand lift-md ${WIDTH[shot.span]} ${HEIGHT[shot.span]}`}
                style={{
                  transform: `translateY(${lift}px)`,
                  transition: "transform 700ms var(--ease-soft)",
                }}
              >
                <Photo
                  src={shot.src}
                  alt={shot.alt}
                  position={shot.position}
                  seed={i}
                  sizes="(max-width: 640px) 86vw, (max-width: 1024px) 42vw, 32vw"
                  className="transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                />

                {/* caption, revealed on hover and always visible on touch */}
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent opacity-90 transition-opacity duration-500 sm:opacity-0 sm:group-hover:opacity-100" />
                  <span className="relative block translate-y-0 text-[0.8125rem] font-medium tracking-[0.01em] text-white/80 transition-transform duration-500 sm:translate-y-3 sm:group-hover:translate-y-0">
                    {shot.category}
                  </span>
                  <span className="relative mt-1 block font-display text-[1.05rem] leading-snug text-white transition-transform duration-500 sm:translate-y-3 sm:group-hover:translate-y-0">
                    {shot.caption}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* progress */}
        <div className="mx-auto mt-8 w-full max-w-7xl px-5 sm:px-8">
          <div className="h-1.5 overflow-hidden rounded-full bg-sand">
            <div
              className="h-full rounded-full bg-coral"
              style={{ width: `${progress * 100}%`, transition: "width 180ms linear" }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes cat-in {
          from { opacity: 0; transform: translate3d(0, 8px, 0); }
          to   { opacity: 1; transform: none; }
        }
      `}</style>
    </section>
  );
}
