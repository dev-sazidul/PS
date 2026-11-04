import "server-only"
import { cache } from "react"
import { getDocument, listDocuments } from "./repository"
import { getCompanySettings } from "./settings"
import { SPECS, spec, type SpecKey } from "./specs"
import type { HomePayload, Navigation } from "@/services/types"

/** Read services for the public site. Everything here returns published records only. */

export function listPublished<T>(key: SpecKey, limit = 100): T[] {
  return listDocuments<T>(spec(key), { pageSize: limit }).items
}

/** A published record by its slug. Ids are not accepted, so every page has one public URL. */
export function getPublished<T>(key: SpecKey, slug: string): T | null {
  const doc = getDocument<Record<string, unknown>>(spec(key), slug)
  return doc && doc.slug === slug ? (doc as T) : null
}

function pick<T>(items: Record<string, unknown>[], fields: string[]): T[] {
  return items.map((item) => Object.fromEntries(["id", ...fields].filter((name) => item[name] !== undefined).map((name) => [name, item[name]]))) as T[]
}

/** Settings plus the slim lists the navbar, footer, and contact form need. Cached per request. */
export const getNavigation = cache(
  (): Navigation => ({
    settings: getCompanySettings(),
    services: pick(listPublished("services"), ["title", "slug", "summary", "icon", "image_url", "featured", "order"]),
    industries: pick(listPublished("industries"), ["title", "slug", "summary", "icon", "image_url", "featured", "order"]),
    products: pick(listPublished("products"), ["name", "slug", "tagline", "summary", "mark_color", "screenshot_url", "category", "featured", "order", "is_sample"]),
    resources: pick(listPublished("resources"), ["title", "slug", "category", "excerpt", "cover_url", "author", "read_time", "featured", "order", "is_sample"]),
  }),
)

export const getHomepage = cache(
  (): HomePayload => ({
    settings: getCompanySettings(),
    services: listPublished("services"),
    industries: listPublished("industries"),
    products: listPublished("products"),
    projects: listPublished("projects", 8),
    case_studies: listPublished("case-studies", 8),
    team: listPublished("team"),
    testimonials: listPublished("testimonials"),
    resources: listPublished("resources", 8),
    jobs: listPublished("job-openings", 8),
  }),
)

export const STATIC_PATHS = ["/", "/about", "/services", "/industries", "/products", "/work", "/case-studies", "/resources", "/leadership", "/careers", "/contact", "/privacy", "/terms"]

export function sitemapPaths() {
  const paths = [...STATIC_PATHS]
  for (const item of SPECS) {
    if (!("publicPath" in item)) continue
    for (let page = 1; ; page += 1) {
      const result = listDocuments<{ slug?: string }>(item, { page, pageSize: 200 })
      for (const doc of result.items) if (doc.slug) paths.push(`${item.publicPath}/${doc.slug}`)
      if (page * result.page_size >= result.total) break
    }
  }
  return paths
}
