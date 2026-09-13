"use client";

import { useInView } from "@/lib/hooks";
import type { ReactNode } from "react";

/**
 * Scroll reveal. Deliberately understated — 18px and a fade.
 * Large entrance animations on a page this long read as fussy, not premium.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 18,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article" | "span";
}) {
  const [ref, seen] = useInView<HTMLDivElement>(0.18);

  return (
    <Tag
      // @ts-expect-error – polymorphic ref is safe for the tags we allow
      ref={ref}
      className={className}
      style={{
        opacity: seen ? 1 : 0,
        transform: seen ? "none" : `translate3d(0, ${y}px, 0)`,
        transition: `opacity 700ms var(--ease-soft) ${delay}ms, transform 700ms var(--ease-soft) ${delay}ms`,
      }}
    >
      {children}
    </Tag>
  );
}
