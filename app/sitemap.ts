import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://faris.co.in",
      lastModified: "2026-12-29",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
