"use client";

import { Arrow, Button } from "@/components/ui/Button";
import { useVisitDialog } from "@/components/ui/VisitDialog";
import { useEffect } from "react";
import { registerNavSurface, unregisterNavSurface } from "@/lib/navSurface";
import { useAmbient } from "@/lib/hooks";
import { nav, programs, school } from "@/lib/content";

const mapsQuery = encodeURIComponent(
  `${school.legalName}, ${school.address.lines.join(", ")}, ${school.address.pin}`
);

export default function Footer() {
  const ref = useAmbient<HTMLElement>();
  const { open } = useVisitDialog();

  useEffect(() => {
    registerNavSurface("footer", ref.current, true);
    return () => unregisterNavSurface("footer");
  }, [ref]);

  return (
    <footer id="contact" ref={ref} className="relative overflow-hidden bg-[#16224A] text-[#E9E2D2]">
      {/* hills carrying the night sky down from the section above */}
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[110px] w-full" aria-hidden="true">
        <path d="M0 0q360 66 720 22t720-14V90H0Z" fill="#1B2749" />
      </svg>

      {/* stars */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64" aria-hidden="true">
        {[[10, 22], [23, 40], [38, 18], [52, 34], [66, 24], [79, 42], [91, 20], [30, 58], [72, 60]].map(([x, y], k) => (
          <span key={k} className="absolute h-1 w-1 rounded-full bg-white/70 animate-twinkle"
            style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${k * 0.6}s` }} />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-24 sm:px-8 sm:pt-28">
        {/* ------------------------------------------------------ contact */}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="mb-3 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-[#E9E2D2]/55">
              Contact
            </p>
            <h2 className="font-display text-[clamp(1.9rem,1.3rem+2vw,2.9rem)] leading-none">
              Come and find us.
            </h2>

            <address className="mt-7 not-italic">
              <p className="max-w-[34ch] text-[1rem] leading-relaxed text-[#E9E2D2]/85">
                {school.address.lines.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
                <span className="block">
                  {school.address.city} — {school.address.pin}
                </span>
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-[0.74rem] font-semibold uppercase tracking-wider text-[#E9E2D2]/50">Phone</p>
                  {school.phones.map((p) => (
                    <a key={p} href={`tel:${p.replace(/\s/g, "")}`}
                      className="block font-display text-[1.05rem] transition-colors hover:text-yolk">
                      {p}
                    </a>
                  ))}
                </div>
                <div>
                  <p className="text-[0.74rem] font-semibold uppercase tracking-wider text-[#E9E2D2]/50">Email</p>
                  <a href={`mailto:${school.email}`}
                    className="block break-all font-display text-[1.05rem] transition-colors hover:text-yolk">
                    {school.email}
                  </a>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-[0.74rem] font-semibold uppercase tracking-wider text-[#E9E2D2]/50">Hours</p>
                {school.hours.map((h) => (
                  <p key={h.days} className="text-[0.95rem] text-[#E9E2D2]/85">
                    <span className="text-[#E9E2D2]/60">{h.days}</span> · {h.time}
                  </p>
                ))}
              </div>
            </address>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={open} className="!shadow-[0_10px_28px_-12px_rgba(0,0,0,0.65)]">
                Book a Visit <Arrow />
              </Button>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 font-display text-[0.98rem] transition-colors hover:border-white/60 hover:bg-white/5"
              >
                Open in Maps <Arrow />
              </a>
            </div>
          </div>

          {/* -------------------------------------------------- sitemap */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:pt-14">
            <nav aria-label="Footer">
              <p className="mb-3 text-[0.74rem] font-semibold uppercase tracking-wider text-[#E9E2D2]/50">Explore</p>
              <ul className="space-y-1.5">
                {nav.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="text-[0.94rem] text-[#E9E2D2]/80 transition-colors hover:text-yolk">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="mb-3 text-[0.74rem] font-semibold uppercase tracking-wider text-[#E9E2D2]/50">Programs</p>
              <ul className="space-y-1.5">
                {programs.map((p) => (
                  <li key={p.id}>
                    <a href="#programs" className="text-[0.94rem] text-[#E9E2D2]/80 transition-colors hover:text-yolk">
                      {p.name} <span className="text-[#E9E2D2]/45">· {p.age}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-3 text-[0.74rem] font-semibold uppercase tracking-wider text-[#E9E2D2]/50">Follow</p>
              <ul className="space-y-1.5">
                {school.social.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer"
                      className="text-[0.94rem] text-[#E9E2D2]/80 transition-colors hover:text-yolk">
                      {s.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`https://wa.me/${school.whatsapp}`} target="_blank" rel="noopener noreferrer"
                    className="text-[0.94rem] text-[#E9E2D2]/80 transition-colors hover:text-yolk">
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* ------------------------------------------------------ colophon */}
        <div className="mt-16 flex flex-col items-start gap-4 border-t border-white/12 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <span className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-coral">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 11h16v7.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5V11Z" fill="#fff" opacity="0.95" />
                <path d="M4 11a8 8 0 0 1 16 0" fill="#fff" opacity="0.55" />
                <path d="M12 2.2l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" fill="var(--color-yolk)" />
              </svg>
            </span>
            <span className="font-display text-[1.05rem]">Tiny Troves Preschool</span>
          </span>
          <p className="text-[0.84rem] text-[#E9E2D2]/50">
            © {new Date().getFullYear()} {school.legalName}. Ages {school.ages}, Anekal, Bengaluru.
          </p>
        </div>
      </div>
    </footer>
  );
}
