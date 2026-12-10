import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { isIndexable, site, siteUrl } from "@/lib/site";
import { homeJsonLd, serializeJsonLd } from "@/lib/structured-data";
import "./globals.css";

// Self-hosted (Latin subset, variable weight) so builds never depend on
// fetching from Google Fonts — that fetch failed intermittently on Vercel.
const fredoka = localFont({
  src: "./fonts/fredoka-latin-var.woff2",
  weight: "300 700",
  style: "normal",
  variable: "--font-fredoka",
  display: "swap",
});

const jakarta = localFont({
  src: [
    { path: "./fonts/plus-jakarta-sans-latin-var.woff2", weight: "200 800", style: "normal" },
    { path: "./fonts/plus-jakarta-sans-italic-latin-var.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--font-jakarta",
  display: "swap",
});

/*
 * All URLs resolve against metadataBase, which comes from NEXT_PUBLIC_SITE_URL
 * (see lib/site.ts), so a domain change is one environment variable.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [...site.keywords],
  category: "education",
  alternates: { canonical: "/" },
  robots: isIndexable
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      }
    : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: site.legalName,
    title: site.title,
    description: site.socialDescription,
    images: [site.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.socialDescription,
    images: [{ url: site.ogImage.url, alt: site.ogImage.alt }],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  appleWebApp: { title: site.name },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.language} className={`${fredoka.variable} ${jakarta.variable}`}>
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
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd()) }}
        />
      </body>
    </html>
  );
}
