import type { ZodType } from "zod"
import {
  applicationSchema,
  caseStudySchema,
  industrySchema,
  inquirySchema,
  jobSchema,
  productSchema,
  projectSchema,
  resourceSchema,
  serviceSchema,
  teamSchema,
  testimonialSchema,
} from "./schemas"

export type Spec = {
  /** Identifier used in admin URLs, e.g. /admin/case-studies. */
  key: string
  /** SQLite table name. */
  table: string
  model: ZodType
  /** Fields matched by the admin search box. */
  search: readonly string[]
  /** Field the slug is generated from, or null when the type has no slug. */
  slugFrom: string | null
  /** Fields that may be used as exact-match list filters. */
  filters: readonly string[]
  hasPublished: boolean
  /** Submissions from the public site: inquiries and applications. */
  submission?: boolean
  /** Public URL prefix, when the type has its own pages. */
  publicPath?: string
}

export const SPECS = [
  { key: "services", table: "services", model: serviceSchema, search: ["title", "summary", "description"], slugFrom: "title", filters: ["featured"], hasPublished: true, publicPath: "/services" },
  { key: "industries", table: "industries", model: industrySchema, search: ["title", "summary", "description"], slugFrom: "title", filters: ["featured"], hasPublished: true, publicPath: "/industries" },
  { key: "products", table: "products", model: productSchema, search: ["name", "summary", "tagline", "description"], slugFrom: "name", filters: ["featured"], hasPublished: true, publicPath: "/products" },
  { key: "projects", table: "projects", model: projectSchema, search: ["title", "summary", "industry", "description"], slugFrom: "title", filters: ["featured", "industry"], hasPublished: true, publicPath: "/work" },
  { key: "case-studies", table: "case_studies", model: caseStudySchema, search: ["title", "summary", "industry", "overview"], slugFrom: "title", filters: ["featured", "industry"], hasPublished: true, publicPath: "/case-studies" },
  { key: "team", table: "team_members", model: teamSchema, search: ["full_name", "designation", "bio"], slugFrom: "designation", filters: ["department"], hasPublished: true },
  { key: "testimonials", table: "testimonials", model: testimonialSchema, search: ["quote", "client_name", "company"], slugFrom: null, filters: ["featured"], hasPublished: true },
  { key: "resources", table: "resources", model: resourceSchema, search: ["title", "excerpt", "content", "category"], slugFrom: "title", filters: ["featured", "category"], hasPublished: true, publicPath: "/resources" },
  { key: "job-openings", table: "job_openings", model: jobSchema, search: ["title", "department", "location", "description"], slugFrom: "title", filters: ["department"], hasPublished: true, publicPath: "/careers" },
  { key: "inquiries", table: "contact_inquiries", model: inquirySchema, search: ["name", "email", "company", "message", "service"], slugFrom: null, filters: ["status"], hasPublished: false, submission: true },
  { key: "job-applications", table: "job_applications", model: applicationSchema, search: ["name", "email", "job_title", "cover_letter"], slugFrom: null, filters: ["status"], hasPublished: false, submission: true },
] as const satisfies readonly Spec[]

export type SpecKey = (typeof SPECS)[number]["key"]

export const TABLES = SPECS.map((spec) => spec.table)

export function findSpec(key: string | undefined): Spec | undefined {
  return SPECS.find((spec) => spec.key === key)
}

export function spec(key: SpecKey): Spec {
  const found = findSpec(key)
  if (!found) throw new Error(`Unknown content type ${key}`)
  return found
}
