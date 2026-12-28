import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://insaafforjanta.vercel.app";
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/civilian`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/lawyer`, changeFrequency: "weekly", priority: 0.9 },
  ];
}
