"use client";

import { useEffect, useState } from "react";
import { school } from "@/lib/content";
import { useVisitDialog } from "./VisitDialog";

/** Mobile-only bar. Appears once the hero is behind you, hides over the footer. */
export default function StickyCTA() {
  const [show, setShow] = useState(false);
  const { open } = useVisitDialog();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const nearEnd =
        y + window.innerHeight > document.documentElement.scrollHeight - 520;
      setShow(y > window.innerHeight * 0.8 && !nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] lg:hidden"
      style={{
        opacity: show ? 1 : 0,
        transform: show ? "none" : "translateY(120%)",
        transition: "opacity 350ms var(--ease-soft), transform 420ms var(--ease-soft)",
        pointerEvents: show ? "auto" : "none",
      }}
    >
      <div className="flex items-center gap-2 rounded-full border border-hairline bg-cream/92 p-1.5 pl-4 backdrop-blur-xl lift-lg">
        <span className="min-w-0 flex-1 truncate text-[0.82rem] font-medium text-ink-soft">
          Free trial session available
        </span>
        <a
          href={`tel:${school.phones[0].replace(/\s/g, "")}`}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white ring-1 ring-hairline"
          aria-label={`Call ${school.name}`}
        >
          <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
            <path d="M5.2 2.4 6.9 6l-1.6 1.7a9.6 9.6 0 0 0 4 4L11 10.1l3.6 1.7-.6 2.6a1.3 1.3 0 0 1-1.4 1C7.3 15 2 9.7 1.6 4.4A1.3 1.3 0 0 1 2.6 3l2.6-.6Z"
              fill="none" stroke="var(--color-ink)" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </a>
        <button
          onClick={open}
          className="shrink-0 rounded-full bg-coral px-5 py-3 font-display text-[0.92rem] text-white lift-sm"
        >
          Book a Visit
        </button>
      </div>
    </div>
  );
}
