"use client";

import { useEffect, useState } from "react";
import { nav, school } from "@/lib/content";
import { Arrow, Button } from "./Button";
import { useVisitDialog } from "./VisitDialog";
import Logo from "./Logo";
import { isNavOverDark, subscribeNavSurface } from "@/lib/navSurface";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const [menu, setMenu] = useState(false);
  const { open } = useVisitDialog();

  /**
   * The nav inverts while a dark surface (the night scene, the footer) sits
   * beneath it. Surfaces publish their own state; see lib/navSurface.
   */
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      setOnDark(isNavOverDark());
      setScrolled(window.scrollY > 24);
      frame = 0;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    const unsub = subscribeNavSurface(schedule);
    return () => {
      unsub();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menu]);

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled
            ? onDark
              ? "border-b border-white/10 bg-[#16224A]/72 py-2.5 backdrop-blur-xl"
              : "border-b border-hairline/70 bg-cream/80 py-2.5 backdrop-blur-xl supports-[backdrop-filter]:bg-cream/70"
            : "border-b border-transparent bg-transparent py-4",
        ].join(" ")}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <a href="#top" className="shrink-0" aria-label={`${school.name} — home`}>
            <Logo compact={scrolled} dark={onDark} />
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={`group relative rounded-full px-3.5 py-2 text-[0.9rem] font-medium transition-colors ${
                  onDark ? "text-[#E9E2D2]/75 hover:text-white" : "text-ink-soft hover:text-ink"
                }`}
              >
                <span className="relative">
                  {n.label}
                  <span className="absolute -bottom-1 left-1/2 h-[3px] w-0 -translate-x-1/2 rounded-full bg-coral transition-all duration-300 group-hover:w-full" />
                </span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <Button onClick={open} className="text-[0.9rem]">
                Book a Visit <Arrow />
              </Button>
            </span>
            <button
              onClick={() => setMenu(true)}
              className={`grid h-11 w-11 place-items-center rounded-full ring-1 transition lg:hidden ${
                onDark ? "bg-white/10 ring-white/20" : "bg-white/80 ring-hairline lift-sm hover:bg-white"
              }`}
              aria-label="Open menu"
              aria-expanded={menu}
            >
              <svg width="19" height="15" viewBox="0 0 19 15" fill="none">
                <path d="M1 1.5h17M1 7.5h17M1 13.5h11" stroke={onDark ? "#E9E2D2" : "var(--color-ink)"} strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* ---------------------------------------------------- mobile menu */}
      <div
        className={[
          "fixed inset-0 z-[60] lg:hidden",
          menu ? "pointer-events-auto" : "pointer-events-none",
        ].join(" ")}
        aria-hidden={!menu}
        inert={!menu}
      >
        <div
          className="absolute inset-0 bg-cream transition-opacity duration-400"
          style={{ opacity: menu ? 1 : 0 }}
        />
        <div
          className="relative flex h-full flex-col px-6 pb-10 pt-5 transition-opacity duration-300"
          style={{ opacity: menu ? 1 : 0, visibility: menu ? "visible" : "hidden" }}
        >
          <div className="flex items-center justify-between">
            <Logo />
            <button
              onClick={() => setMenu(false)}
              className="grid h-11 w-11 place-items-center rounded-full bg-white ring-1 ring-hairline"
              aria-label="Close menu"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="var(--color-ink)" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <nav className="mt-10 flex flex-col gap-1" aria-label="Mobile">
            {nav.map((n, i) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setMenu(false)}
                className="font-display text-[2rem] leading-[1.5] text-ink transition-colors hover:text-coral-deep"
                style={{
                  opacity: menu ? 1 : 0,
                  transform: menu ? "none" : "translateY(14px)",
                  transition: `opacity 420ms var(--ease-soft) ${i * 45 + 90}ms, transform 420ms var(--ease-soft) ${i * 45 + 90}ms`,
                }}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="mt-auto space-y-3">
            <Button onClick={() => { setMenu(false); open(); }} className="w-full">
              Book a Visit <Arrow />
            </Button>
            <p className="text-center text-[0.85rem] text-ink-mute">
              <a href={`tel:${school.phones[0].replace(/\s/g, "")}`} className="font-semibold text-ink-soft">{school.phones[0]}</a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
