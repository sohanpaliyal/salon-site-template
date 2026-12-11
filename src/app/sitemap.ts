import type { MetadataRoute } from "next";
import { business } from "@/config/business";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: business.seo.siteUrl, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
