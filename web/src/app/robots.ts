import type { MetadataRoute } from "next"
import { absoluteUrl, siteOrigin } from "@/lib/seo"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/admin/"] },
    sitemap: `${siteOrigin()}/sitemap.xml`,
    host: absoluteUrl("/"),
  }
}
