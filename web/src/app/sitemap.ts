import type { MetadataRoute } from "next"
import { absoluteUrl } from "@/lib/seo"
import { sitemapPaths } from "@/server/content"

export const dynamic = "force-dynamic"

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapPaths().map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }))
}
