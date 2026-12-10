/**
 * Site-wide SEO configuration: the public URL, titles, descriptions and the
 * shared social image. Canonical URLs, Open Graph, the sitemap, robots.txt and
 * structured data all read from here.
 *
 * Moving to a custom domain: set NEXT_PUBLIC_SITE_URL in the Vercel project
 * (Production environment) and redeploy. Nothing else needs to change.
 */

/** Used when NEXT_PUBLIC_SITE_URL is not set. */
const DEFAULT_SITE_URL = "https://tiny-troves.vercel.app";

function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || DEFAULT_SITE_URL;
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  // Origin only: no trailing slash, so `${siteUrl}/path` is always clean.
  // Throws at build time on a malformed value rather than shipping bad URLs.
  return new URL(withProtocol).origin;
}

/** The site's public origin, e.g. "https://tiny-troves.vercel.app". */
export const siteUrl = resolveSiteUrl();

/**
 * Absolute URL for a path on this site. The home page is the bare origin, the
 * same form Next.js emits for the canonical and og:url, so every reference to
 * it (sitemap, structured data, metadata) is identical.
 */
export function absoluteUrl(path = "/"): string {
  const url = new URL(path, `${siteUrl}/`).toString();
  return url === `${siteUrl}/` ? siteUrl : url;
}

/**
 * Only production deployments are indexed. Vercel preview deployments get
 * `noindex` and a disallow-all robots.txt so they never compete with the real
 * site in search results. Off Vercel (local builds, other hosts) this is true.
 */
export const isIndexable =
  process.env.VERCEL_ENV === undefined || process.env.VERCEL_ENV === "production";

export const site = {
  name: "Tiny Troves",
  legalName: "Tiny Troves Preschool",
  title: "Tiny Troves | A Little World of Big Discoveries",
  /** Search result snippet: kept under ~160 characters so it isn't truncated. */
  description:
    "Tiny Troves is a nurturing, play-based preschool in Chandapura, Bengaluru for ages 1.5–6. " +
    "Playgroup to Sr. KG, where little ones learn, explore, discover and grow.",
  /** Social cards have more room, and parents read these in WhatsApp. */
  socialDescription:
    "A fun, nurturing preschool and day care in Marsur Gate, Chandapura, Bengaluru. " +
    "Playgroup, Nursery, Jr. KG and Sr. KG for children aged 1.5 to 6, with small classes " +
    "and plenty of creative, play-based learning.",
  keywords: [
    "preschool",
    "best preschool in Chandapura",
    "preschool in Bengaluru",
    "preschool for kids",
    "play-based learning",
    "early childhood education",
    "early learning centre",
    "nursery school",
    "kindergarten",
    "playgroup",
    "day care",
    "child development",
    "creative learning for children",
    "preschool Marsur Gate",
    "preschool Chandapura",
    "Tiny Troves Preschool",
  ],
  locale: "en_IN",
  language: "en-IN",
  themeColor: "#FFFBF3",
  ogImage: {
    url: "/og-image.png",
    width: 1200,
    height: 630,
    type: "image/png",
    alt: "Tiny Troves preschool — A Little World of Big Discoveries. Playgroup, Nursery, Jr. KG and Sr. KG in Chandapura, Bengaluru.",
  },
  /** Square brand mark used as the organisation logo in structured data. */
  logo: { url: "/android-chrome-512x512.png", width: 512, height: 512 },
} as const;
