import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://tharun-portfolio-theta.vercel.app/",
      lastModified: new Date("2026-12-19"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
