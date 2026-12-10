import type { MetadataRoute } from "next";
import { absoluteUrl, getSitemapPages, siteLastModified } from "@/lib/site-data";

// Holiday pages come and go by date (lib/holiday-offers.ts); refresh at most once an hour.
export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${siteLastModified}T00:00:00.000Z`);

  return getSitemapPages().map((page) => ({
    url: absoluteUrl(page.path),
    lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
    images: page.images.map((image) => absoluteUrl(image)),
  }));
}
