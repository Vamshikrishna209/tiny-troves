import type { MetadataRoute } from "next";
import { absoluteUrl, isIndexable } from "@/lib/site";

/**
 * Served at /robots.txt. The site is one public page with no admin or private
 * routes, so production allows everything (including /_next/ CSS, JS and
 * images, which crawlers need to render the page). Preview deployments are
 * closed to crawlers entirely.
 */
export default function robots(): MetadataRoute.Robots {
  if (!isIndexable) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
