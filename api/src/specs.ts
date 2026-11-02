import { ZodTypeAny } from "zod"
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
  route: string
  collection: string
  model: ZodTypeAny
  search: string[]
  slugFrom: string | null
  filters: string[]
  hasPublished: boolean
  adminOnly?: boolean
  publicCreate?: boolean
  sort?: [string, 1 | -1][]
}

export const SPECS: Spec[] = [
  { route: "services", collection: "services", model: serviceSchema, search: ["title", "summary", "description"], slugFrom: "title", filters: ["featured"], hasPublished: true },
  { route: "industries", collection: "industries", model: industrySchema, search: ["title", "summary", "description"], slugFrom: "title", filters: ["featured"], hasPublished: true },
  { route: "products", collection: "products", model: productSchema, search: ["name", "summary", "tagline", "description"], slugFrom: "name", filters: ["featured"], hasPublished: true },
  { route: "projects", collection: "projects", model: projectSchema, search: ["title", "summary", "industry", "description"], slugFrom: "title", filters: ["featured", "industry"], hasPublished: true },
  { route: "case-studies", collection: "case_studies", model: caseStudySchema, search: ["title", "summary", "industry", "overview"], slugFrom: "title", filters: ["featured", "industry"], hasPublished: true },
  { route: "team", collection: "team_members", model: teamSchema, search: ["full_name", "designation", "bio"], slugFrom: "designation", filters: ["department"], hasPublished: true },
  { route: "testimonials", collection: "testimonials", model: testimonialSchema, search: ["quote", "client_name", "company"], slugFrom: null, filters: ["featured"], hasPublished: true },
  { route: "resources", collection: "resources", model: resourceSchema, search: ["title", "excerpt", "content", "category"], slugFrom: "title", filters: ["featured", "category"], hasPublished: true },
  { route: "job-openings", collection: "job_openings", model: jobSchema, search: ["title", "department", "location", "description"], slugFrom: "title", filters: ["department"], hasPublished: true },
  {
    route: "job-applications",
    collection: "job_applications",
    model: applicationSchema,
    search: ["name", "email", "job_title", "cover_letter"],
    slugFrom: null,
    filters: [],
    hasPublished: false,
    adminOnly: true,
    publicCreate: true,
    sort: [["created_at", -1]],
  },
  {
    route: "inquiries",
    collection: "contact_inquiries",
    model: inquirySchema,
    search: ["name", "email", "company", "message", "service"],
    slugFrom: null,
    filters: [],
    hasPublished: false,
    adminOnly: true,
    publicCreate: true,
    sort: [["created_at", -1]],
  },
]
