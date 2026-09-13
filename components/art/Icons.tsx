/** Hand-drawn-feeling glyphs used across the philosophy and approach sections. */

type P = { className?: string };
const S = { fill: "none", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const Glyph: Record<string, (p: P) => React.ReactElement> = {
  ball: ({ className }: P) => (
    <svg viewBox="0 0 32 32" className={className} stroke="currentColor" {...S}>
      <circle cx="16" cy="16" r="11" />
      <path d="M5 16h22M16 5c4 6 4 16 0 22M16 5c-4 6-4 16 0 22" />
    </svg>
  ),
  leaf: ({ className }: P) => (
    <svg viewBox="0 0 32 32" className={className} stroke="currentColor" {...S}>
      <path d="M8 24C6 14 12 6 25 6c1 13-6 19-17 18Z" />
      <path d="M25 6 9 23" />
    </svg>
  ),
  brush: ({ className }: P) => (
    <svg viewBox="0 0 32 32" className={className} stroke="currentColor" {...S}>
      <path d="M20 5 27 12 16 23l-7-7L20 5Z" />
      <path d="M9 16c-3 1-4 4-4 7 3 0 6-1 7-4" />
    </svg>
  ),
  puzzle: ({ className }: P) => (
    <svg viewBox="0 0 32 32" className={className} stroke="currentColor" {...S}>
      <path d="M6 6h8a3 3 0 0 1 6 0h6v7a3 3 0 0 0 0 6v7h-7a3 3 0 0 0-6 0H6V6Z" />
    </svg>
  ),
  plant: ({ className }: P) => (
    <svg viewBox="0 0 32 32" className={className} stroke="currentColor" {...S}>
      <path d="M16 27V13" />
      <path d="M16 17c-5 0-8-3-8-8 5 0 8 3 8 8ZM16 15c4 0 7-3 7-7-4 0-7 3-7 7Z" />
      <path d="M9 27h14" />
    </svg>
  ),
  book: ({ className }: P) => (
    <svg viewBox="0 0 32 32" className={className} stroke="currentColor" {...S}>
      <path d="M16 9C13 6 9 6 5 7v17c4-1 8-1 11 2 3-3 7-3 11-2V7c-4-1-8-1-11 2Z" />
      <path d="M16 9v18" />
    </svg>
  ),
  sun: ({ className }: P) => (
    <svg viewBox="0 0 32 32" className={className} stroke="currentColor" {...S}>
      <circle cx="16" cy="16" r="6.5" />
      <path d="M16 3v3M16 26v3M3 16h3M26 16h3M7 7l2 2M23 23l2 2M25 7l-2 2M9 23l-2 2" />
    </svg>
  ),
  apple: ({ className }: P) => (
    <svg viewBox="0 0 32 32" className={className} stroke="currentColor" {...S}>
      <path d="M16 11c-2-2-7-2-9 2s0 12 4 14c2 1 3 0 5 0s3 1 5 0c4-2 6-10 4-14s-7-4-9-2Z" />
      <path d="M16 11V7c0-2 2-3 4-3" />
    </svg>
  ),
  shield: ({ className }: P) => (
    <svg viewBox="0 0 32 32" className={className} stroke="currentColor" {...S}>
      <path d="M16 4l11 4v8c0 6-5 10-11 12-6-2-11-6-11-12V8l11-4Z" />
      <path d="M11.5 16l3 3 6-6" />
    </svg>
  ),
  heart: ({ className }: P) => (
    <svg viewBox="0 0 32 32" className={className} stroke="currentColor" {...S}>
      <path d="M16 27S4 20 4 12a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 8-12 15-12 15Z" />
    </svg>
  ),
  blocks: ({ className }: P) => (
    <svg viewBox="0 0 32 32" className={className} stroke="currentColor" {...S}>
      <rect x="5" y="18" width="10" height="9" rx="2" />
      <rect x="17" y="18" width="10" height="9" rx="2" />
      <rect x="11" y="7" width="10" height="9" rx="2" />
    </svg>
  ),
  star: ({ className }: P) => (
    <svg viewBox="0 0 32 32" className={className} stroke="currentColor" {...S}>
      <path d="m16 4 3.6 7.6 8.4 1.1-6.1 5.8 1.5 8.3L16 22.9 8.6 26.8l1.5-8.3L4 12.7l8.4-1.1L16 4Z" />
    </svg>
  ),
};
