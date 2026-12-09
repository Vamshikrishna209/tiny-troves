"use client";

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-display " +
  "text-[0.98rem] tracking-tight transition-[background-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] " +
  "active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary:
    "bg-coral text-white px-7 py-3.5 lift-md hover:bg-coral-deep hover:lift-lg",
  secondary:
    "bg-white/90 text-ink px-7 py-3.5 ring-1 ring-hairline lift-sm hover:bg-white hover:lift-md",
  ghost:
    "text-ink-soft px-4 py-2 hover:text-ink",
};

export function Button({
  variant = "primary",
  href,
  children,
  className = "",
  ...rest
}: {
  variant?: Variant;
  href?: string;
  children: ReactNode;
  className?: string;
} & Omit<ComponentProps<"button">, "ref">) {
  const cls = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}

/** Small arrow that nudges forward on hover — used on most CTAs. */
export function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"
      className="transition-transform duration-300 group-hover:translate-x-1">
      <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.9"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
