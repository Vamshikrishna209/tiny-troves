import type { Metadata, Viewport } from "next";
import { Fredoka, Plus_Jakarta_Sans } from "next/font/google";
import { school } from "@/lib/content";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-fredoka",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
  display: "swap",
});

const description =
  `Tiny Troves is a preschool at ${school.area}, Bengaluru for children aged 1.5 to 6 — ` +
  "a second home where curiosity leads the day. Playgroup, Nursery, Jr. KG and Sr. KG " +
  "programs, small classes and an open-door policy. Book a visit.";

export const metadata: Metadata = {
  metadataBase: new URL("https://tinytrovespreschool.in"),
  title: {
    default: "Tiny Troves Preschool — A little world for big imaginations",
    template: "%s · Tiny Troves Preschool",
  },
  description,
  keywords: [
    "preschool Chandapura", "preschool Marsur Gate", "playschool Marasur", "preschool Naganayakanahalli",
    "kindergarten Bengaluru", "Tiny Troves Preschool", "daycare Chandapura",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://tinytrovespreschool.in",
    siteName: school.legalName,
    title: "Tiny Troves Preschool — A little world for big imaginations",
    description,
  },
  twitter: { card: "summary_large_image", title: school.legalName, description },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#FFFBF3",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/** Local-business structured data — meaningful for a neighbourhood preschool. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Preschool",
  name: school.legalName,
  description,
  url: "https://tinytrovespreschool.in",
  email: school.email,
  telephone: school.phones,
  address: {
    "@type": "PostalAddress",
    streetAddress: school.address.lines.join(", "),
    addressLocality: school.address.city,
    addressRegion: "Karnataka",
    postalCode: school.address.pin,
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:30",
      closes: "17:00",
    },
  ],
  sameAs: school.social.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${fredoka.variable} ${jakarta.variable}`}>
      <body>
        <a
          href="#welcome"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:lift-md"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
