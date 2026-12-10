import type { ReactNode } from "react";

/**
 * The small label above a section heading: a white pill with a coloured dot,
 * the same one the hero opens with. `tone` picks the dot's colour from the
 * palette; `dark` is for the night scene and the footer.
 */
export default function Eyebrow({
  children,
  tone = "coral",
  as: Tag = "p",
  dark = false,
  className = "mb-4",
}: {
  children: ReactNode;
  tone?: "coral" | "yolk" | "sage" | "sky" | "lilac";
  /** Use "h2" where the label is the section's only heading. */
  as?: "p" | "h2";
  dark?: boolean;
  className?: string;
}) {
  return (
    <Tag
      className={[
        "flex w-fit items-center gap-2.5 rounded-full py-1.5 pl-3 pr-3.5",
        "font-sans text-[0.68rem] font-semibold uppercase leading-[1.5] tracking-[0.12em] ring-1 sm:text-[0.76rem]",
        "transition-colors duration-500",
        dark ? "bg-white/10 text-[#E9E2D2] ring-white/20" : "bg-white/85 text-ink-soft ring-hairline",
        className,
      ].join(" ")}
    >
      <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: `var(--color-${tone})` }} aria-hidden="true" />
      {children}
    </Tag>
  );
}
