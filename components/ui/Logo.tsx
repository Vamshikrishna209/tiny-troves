import Image from "next/image";

/**
 * The school's official logo (/public/logo.png). It is artwork with a dark
 * silhouette, so on dark surfaces it sits on a soft cream chip to stay legible.
 */
export default function Logo({ compact = false, dark = false }: { compact?: boolean; dark?: boolean }) {
  const h = compact ? 38 : 46;
  return (
    <span
      className={`inline-flex items-center transition-all duration-500 ${
        dark ? "rounded-2xl bg-cream px-2.5 py-1" : ""
      }`}
    >
      <Image
        src="/logo.png"
        alt="Tiny Troves Pre-school"
        width={166}
        height={70}
        priority
        className="w-auto transition-all duration-500"
        style={{ height: h }}
      />
    </span>
  );
}
