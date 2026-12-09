"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { school } from "@/lib/content";
import { Arrow, Button } from "./Button";

const Ctx = createContext<{ open: () => void }>({ open: () => {} });
export const useVisitDialog = () => useContext(Ctx);

const PROGRAMS = ["Playgroup (1.5–3)", "Nursery (3–4)", "Jr. KG (4–5)", "Sr. KG (5–6)", "Not sure yet"];

export function VisitDialogProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const open = useCallback(() => setOpen(true), []);
  return (
    <Ctx.Provider value={{ open }}>
      {children}
      {isOpen && <Dialog onClose={() => setOpen(false)} />}
    </Ctx.Provider>
  );
}

function Dialog({ onClose }: { onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({ parent: "", child: "", program: PROGRAMS[4], when: "", note: "" });

  /* Escape to close, focus the panel on mount, and lock body scroll. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  /* Keep focus inside the dialog while it is open. */
  useEffect(() => {
    const onFocus = (e: FocusEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        panelRef.current.focus();
      }
    };
    document.addEventListener("focusin", onFocus);
    return () => document.removeEventListener("focusin", onFocus);
  }, []);

  /**
   * No backend on this site, so the form composes a WhatsApp message the
   * parent sends themselves. Honest, instant, and it lands in the same inbox
   * the school already watches. Swap for a POST when a backend exists.
   */
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const msg =
      `Hello ${school.name}! I'd like to book a visit.\n\n` +
      `Parent: ${form.parent || "—"}\n` +
      `Child: ${form.child || "—"}\n` +
      `Program: ${form.program}\n` +
      `Preferred day/time: ${form.when || "—"}` +
      (form.note ? `\n\n${form.note}` : "");
    window.open(`https://wa.me/${school.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  const field =
    "w-full rounded-2xl border border-hairline bg-cream/60 px-4 py-3 text-[0.95rem] text-ink " +
    "outline-none transition focus:border-sky-deep focus:bg-white";

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <button
        className="absolute inset-0 bg-ink/45 backdrop-blur-[3px]"
        onClick={onClose}
        aria-label="Close"
        tabIndex={-1}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="visit-title"
        tabIndex={-1}
        className="relative w-full max-w-lg overflow-hidden rounded-t-[2rem] bg-cream lift-lg outline-none sm:rounded-[2rem]"
        style={{ animation: "none" }}
      >
        {/* warm illustrated header */}
        <div className="relative h-24 overflow-hidden bg-sky-50">
          <svg viewBox="0 0 480 96" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <circle cx="62" cy="34" r="26" fill="var(--color-yolk)" opacity="0.85" />
            <path d="M0 74q90-26 176 0t180-10 124 12v20H0Z" fill="var(--color-sage)" opacity="0.55" />
            <path d="M0 86q120-18 240 0t240-6v16H0Z" fill="var(--color-sage)" opacity="0.8" />
            <path d="M368 30c-7 0-13-5-13-12s6-12 13-12c2-7 8-12 16-12s15 6 16 14c8 1 14 7 14 14 0 8-6 14-14 14h-32Z" fill="#fff" opacity="0.9" />
          </svg>
          <button
            onClick={onClose}
            className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink-soft transition hover:bg-white hover:text-ink"
            aria-label="Close dialog"
          >
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="M3 3l9 9M12 3l-9 9" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="max-h-[70vh] overflow-y-auto px-6 pb-7 pt-5 sm:px-8">
          <h2 id="visit-title" className="text-[1.6rem] text-ink">Come and see the school</h2>
          <p className="mt-1.5 text-[0.93rem] leading-relaxed text-ink-soft">
            Tell us a little about your child and we&apos;ll find a time. Weekday mornings
            show the school at its most honest.
          </p>

          <form onSubmit={send} className="mt-5 space-y-3.5">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-[0.78rem] font-semibold uppercase tracking-wider text-ink-mute">Your name</span>
                <input className={field} value={form.parent} onChange={(e) => setForm({ ...form, parent: e.target.value })} placeholder="Parent / guardian" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[0.78rem] font-semibold uppercase tracking-wider text-ink-mute">Child&apos;s age</span>
                <input className={field} value={form.child} onChange={(e) => setForm({ ...form, child: e.target.value })} placeholder="e.g. 3 years" />
              </label>
            </div>

            <label className="block">
              <span className="mb-1.5 block text-[0.78rem] font-semibold uppercase tracking-wider text-ink-mute">Program</span>
              <select className={field} value={form.program} onChange={(e) => setForm({ ...form, program: e.target.value })}>
                {PROGRAMS.map((p) => <option key={p}>{p}</option>)}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-[0.78rem] font-semibold uppercase tracking-wider text-ink-mute">Preferred day &amp; time</span>
              <input className={field} value={form.when} onChange={(e) => setForm({ ...form, when: e.target.value })} placeholder="e.g. Tuesday morning" />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-[0.78rem] font-semibold uppercase tracking-wider text-ink-mute">Anything we should know?</span>
              <textarea rows={2} className={`${field} resize-none`} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Optional" />
            </label>

            <Button type="submit" className="w-full">
              Send on WhatsApp <Arrow />
            </Button>
          </form>

          <p className="mt-4 text-center text-[0.82rem] text-ink-mute">
            Prefer to talk?{" "}
            <a href={`https://wa.me/${school.whatsapp}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-coral-deep underline-offset-2 hover:underline">
              Chat on WhatsApp
            </a>{" "}
            ·{" "}
            <a href={`tel:${school.phones[0].replace(/\s/g, "")}`} className="font-semibold text-coral-deep underline-offset-2 hover:underline">
              {school.phones[0]}
            </a>{" "}
            ·{" "}
            <a href={`mailto:${school.email}`} className="font-semibold text-coral-deep underline-offset-2 hover:underline">
              Email us
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
