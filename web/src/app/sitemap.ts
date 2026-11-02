import type { MetadataRoute } from "next"
import { serverGet } from "@/lib/server-api"
import { absoluteUrl } from "@/lib/seo"
import type { Page } from "@/services/types"

const staticPaths = ["/", "/about", "/services", "/industries", "/products", "/work", "/case-studies", "/resources", "/leadership", "/careers", "/contact", "/privacy", "/terms"]

const collections: [string, string][] = [
  ["/services?page_size=100", "/services"],
  ["/industries?page_size=100", "/industries"],
  ["/products?page_size=100", "/products"],
  ["/projects?page_size=100", "/work"],
  ["/case-studies?page_size=100", "/case-studies"],
  ["/resources?page_size=100", "/resources"],
  ["/job-openings?page_size=100", "/careers"],
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [...staticPaths]
  for (const [apiPath, prefix] of collections) {
    const page = await serverGet<Page<{ slug: string }>>(apiPath)
    for (const item of page?.items ?? []) {
      if (item.slug) paths.push(`${prefix}/${item.slug}`)
    }
  }
  return paths.map((path) => ({ url: absoluteUrl(path), changeFrequency: path === "/" ? "weekly" : "monthly", priority: path === "/" ? 1 : 0.7 }))
}
