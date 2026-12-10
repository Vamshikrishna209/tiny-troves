import { school } from "@/lib/content";
import { absoluteUrl, site, siteUrl } from "@/lib/site";

/**
 * Schema.org JSON-LD for the home page, as one linked @graph:
 * the school (Preschool → EducationalOrganization), the WebSite and the WebPage.
 *
 * Every fact comes from lib/content.ts and is shown on the page itself (footer
 * contact block, hours, social links). Nothing here is invented: no ratings,
 * reviews, accreditation or geo-coordinates.
 */

const ORG_ID = `${siteUrl}/#organization`;
const WEBSITE_ID = `${siteUrl}/#website`;
const WEBPAGE_ID = `${siteUrl}/#webpage`;

/** "+91 89714 98214" → "+918971498214" (E.164, the form schema.org validators expect). */
const e164 = (phone: string) => phone.replace(/[^\d+]/g, "");

/** Mirrors school.hours ("Monday – Saturday · 8:30 am – 5:00 pm", Sunday closed). */
const openingHours = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "08:30",
    closes: "17:00",
  },
];

export function homeJsonLd() {
  const logo = {
    "@type": "ImageObject",
    "@id": `${siteUrl}/#logo`,
    url: absoluteUrl(site.logo.url),
    contentUrl: absoluteUrl(site.logo.url),
    width: site.logo.width,
    height: site.logo.height,
    caption: site.legalName,
  };
  const image = {
    "@type": "ImageObject",
    "@id": `${siteUrl}/#primaryimage`,
    url: absoluteUrl(site.ogImage.url),
    contentUrl: absoluteUrl(site.ogImage.url),
    width: site.ogImage.width,
    height: site.ogImage.height,
    caption: site.ogImage.alt,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Preschool",
        "@id": ORG_ID,
        name: site.legalName,
        alternateName: site.name,
        url: absoluteUrl("/"),
        description: site.socialDescription,
        logo,
        image,
        email: school.email,
        telephone: school.phones.map(e164),
        address: {
          "@type": "PostalAddress",
          streetAddress: school.address.lines.join(", "),
          addressLocality: school.address.city,
          addressRegion: "Karnataka",
          postalCode: school.address.pin,
          addressCountry: "IN",
        },
        openingHoursSpecification: openingHours,
        sameAs: school.social.map((s) => s.href),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: absoluteUrl("/"),
        name: site.name,
        alternateName: site.legalName,
        description: site.description,
        inLanguage: site.language,
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "WebPage",
        "@id": WEBPAGE_ID,
        url: absoluteUrl("/"),
        name: site.title,
        description: site.description,
        inLanguage: site.language,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        primaryImageOfPage: { "@id": `${siteUrl}/#primaryimage` },
      },
    ],
  };
}

/** Serialises JSON-LD for a <script> tag, escaping "<" so content can't close it early. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
