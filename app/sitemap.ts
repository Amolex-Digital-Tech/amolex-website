import type { MetadataRoute } from "next";
import { hasArticle } from "@/lib/articles";
import { serviceDetails } from "@/lib/serviceDetails";
import { posts, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/portfolio", "/blog", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...serviceDetails.map((s) => ({ url: `${site.url}/services/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    // Only articles with a finished body (listed in lib/articles.ts) are published.
    ...posts
      .filter((p) => hasArticle(p.slug))
      .map((p) => ({ url: `${site.url}/blog/${p.slug}`, changeFrequency: "yearly" as const, priority: 0.6, ...(p.published ? { lastModified: p.published } : {}) })),
  ];
}
