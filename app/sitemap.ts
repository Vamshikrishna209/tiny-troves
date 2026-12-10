import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

/**
 * Served at /sitemap.xml. The site is a single page (sections are #anchors,
 * which don't belong in a sitemap). lastModified is the build time: the page is
 * prerendered, so every deploy is a content update.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
