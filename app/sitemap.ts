import type { MetadataRoute } from "next"

import { listedProjects } from "@/lib/site-data"
import { SITE_URL } from "@/lib/metadata"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...listedProjects.map((p) => ({
      url: `${SITE_URL}/projects/${p.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: p.tier === "main" ? 0.8 : 0.4,
    })),
  ]
}
