import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return [
    { url: baseUrl, changeFrequency: "daily", priority: 1 },
    { url: `${baseUrl}/medicines`, changeFrequency: "daily", priority: 0.8 },
    { url: `${baseUrl}/pharmacy`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/pharmacist`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/documents`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
