/**
 * Wordmark. The "o" in Troves is a small open treasure chest — the trove —
 * with three sparks above it, which doubles as the favicon glyph.
 */
export default function Logo({ compact = false, dark = false }: { compact?: boolean; dark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        className="grid shrink-0 place-items-center rounded-2xl bg-coral transition-all duration-500"
        style={{ width: compact ? 34 : 40, height: compact ? 34 : 40 }}
      >
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 11h16v7.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5V11Z" fill="#fff" opacity="0.95" />
          <path d="M4 11a8 8 0 0 1 16 0" fill="#fff" opacity="0.55" />
          <rect x="10.6" y="12.4" width="2.8" height="4" rx="1.2" fill="var(--color-coral)" />
          <path d="M12 2.2l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" fill="var(--color-yolk)" />
          <circle cx="6.4" cy="5.6" r="1.05" fill="var(--color-yolk)" opacity="0.9" />
          <circle cx="17.6" cy="6.2" r="0.85" fill="var(--color-yolk)" opacity="0.75" />
        </svg>
      </span>
      <span
        className={`font-display font-semibold leading-none transition-all duration-500 ${dark ? "text-[#F3EEE2]" : "text-ink"}`}
        style={{ fontSize: compact ? "1.12rem" : "1.28rem" }}
      >
        Tiny&nbsp;Troves
      </span>
    </span>
  );
}
