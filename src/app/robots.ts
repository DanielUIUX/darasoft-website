import type { MetadataRoute } from "next";
import { isLive, origin } from "@/lib/metadata";

// Before launch, pages carry a noindex tag. Crawlers must be able to read it,
// so nothing is blocked here either way.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    ...(isLive && { sitemap: `${origin}/sitemap.xml` }),
  };
}
