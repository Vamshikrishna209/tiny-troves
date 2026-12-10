"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { faqs } from "@/lib/content";
import Eyebrow from "@/components/ui/Eyebrow";

export default function Faq() {
  // First question opens by default so the section never reads as a wall of bars.
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative overflow-hidden py-24 sm:py-32" style={{ background: "linear-gradient(180deg, var(--color-yolk-50) 0%, var(--color-cream) 40%)" }}>
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal className="max-w-[38rem]">
          <Eyebrow tone="sage">Questions</Eyebrow>
          <h2 className="text-title text-ink">
            Everything parents
            <br />
            <span className="italic text-sage-deep">ask us first.</span>
          </h2>
        </Reveal>

        <ul className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} as="li" delay={Math.min(i, 6) * 45}>
                <div
                  className="rounded-[1.4rem] bg-white px-5 transition-shadow duration-300 sm:px-6"
                  style={{
                    boxShadow: isOpen
                      ? "0 4px 12px -4px rgba(120,92,52,0.16), 0 18px 40px -18px rgba(120,92,52,0.26)"
                      : "0 2px 6px -2px rgba(120,92,52,0.14), 0 8px 20px -10px rgba(120,92,52,0.18)",
                  }}
                >
                  <h3>
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-${i}`}
                      className="group flex w-full items-start gap-4 py-5 text-left"
                    >
                      <span
                        className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full transition-[transform,background-color,color] duration-300"
                        style={{
                          background: isOpen ? "var(--color-coral)" : "var(--color-yolk-50)",
                          color: isOpen ? "#fff" : "var(--color-ink-soft)",
                          transform: `rotate(${isOpen ? 135 : 0}deg)`,
                        }}
                      >
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path d="M6 1.5v9M1.5 6h9" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                        </svg>
                      </span>
                      <span
                        className="flex-1 font-display text-[1.12rem] leading-snug transition-colors sm:text-[1.24rem]"
                        style={{ color: isOpen ? "var(--color-coral-deep)" : "var(--color-ink)" }}
                      >
                        {f.q}
                      </span>
                    </button>
                  </h3>

                  {/* 0fr → 1fr gives a genuine height transition with no JS measuring */}
                  <div
                    id={`faq-${i}`}
                    className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p
                        className="max-w-[62ch] pb-6 pl-11 text-[0.97rem] leading-relaxed text-ink-soft transition-opacity duration-400"
                        style={{ opacity: isOpen ? 1 : 0 }}
                      >
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
