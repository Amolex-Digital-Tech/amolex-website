import type { MetadataRoute } from "next";
import { posts, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/portfolio", "/blog", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...posts.filter((p) => p.slug === "4-step-marketing-framework").map((p) => ({ url: `${site.url}/blog/${p.slug}`, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
