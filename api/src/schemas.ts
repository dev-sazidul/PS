import { z } from "zod"

const text = (min = 0, max = 20000) => z.string().min(min).max(max)
const optionalText = (max = 20000) => text(0, max).optional().default("")
const fallback = (value: string, max = 20000) => text(0, max).optional().default(value)

const step = z.object({
  title: text(1, 160),
  description: optionalText(),
})

const feature = z.object({
  title: text(1, 160),
  description: optionalText(),
})

const metric = z.object({
  label: text(1, 120),
  value: text(1, 80),
  is_placeholder: z.boolean().optional().default(true),
})

export const serviceSchema = z.object({
  title: text(2, 160),
  slug: z.string().nullable().optional(),
  summary: text(0, 500).optional().default(""),
  description: optionalText(),
  icon: fallback("Sparkles", 80),
  image_url: optionalText(),
  features: z.array(z.string()).optional().default([]),
  outcomes: z.array(z.string()).optional().default([]),
  process: z.array(step).optional().default([]),
  featured: z.boolean().optional().default(false),
  order: z.coerce.number().optional().default(0),
  published: z.boolean().optional().default(true),
  is_sample: z.boolean().optional().default(false),
  meta_title: optionalText(),
  meta_description: optionalText(),
})

export const industrySchema = z.object({
  title: text(2, 160),
  slug: z.string().nullable().optional(),
  summary: text(0, 500).optional().default(""),
  description: optionalText(),
  icon: fallback("Building2", 80),
  image_url: optionalText(),
  challenges: z.array(z.string()).optional().default([]),
  solutions: z.array(z.string()).optional().default([]),
  related_services: z.array(z.string()).optional().default([]),
  featured: z.boolean().optional().default(false),
  order: z.coerce.number().optional().default(0),
  published: z.boolean().optional().default(true),
  is_sample: z.boolean().optional().default(false),
  meta_title: optionalText(),
  meta_description: optionalText(),
})

export const productSchema = z.object({
  name: text(2, 160),
  slug: z.string().nullable().optional(),
  tagline: optionalText(),
  summary: text(0, 500).optional().default(""),
  description: optionalText(),
  logo_url: optionalText(),
  mark_color: fallback("#1b655c", 40),
  screenshot_url: optionalText(),
  features: z.array(feature).optional().default([]),
  category: optionalText(),
  featured: z.boolean().optional().default(false),
  order: z.coerce.number().optional().default(0),
  published: z.boolean().optional().default(true),
  is_sample: z.boolean().optional().default(false),
  meta_title: optionalText(),
  meta_description: optionalText(),
})

export const projectSchema = z.object({
  title: text(2, 180),
  slug: z.string().nullable().optional(),
  summary: text(0, 500).optional().default(""),
  description: optionalText(),
  industry: optionalText(),
  thumbnail_url: optionalText(),
  images: z.array(z.string()).optional().default([]),
  technologies: z.array(z.string()).optional().default([]),
  client_label: fallback("Sample client"),
  year: optionalText(),
  featured: z.boolean().optional().default(false),
  order: z.coerce.number().optional().default(0),
  published: z.boolean().optional().default(true),
  is_sample: z.boolean().optional().default(false),
  meta_title: optionalText(),
  meta_description: optionalText(),
})

export const caseStudySchema = z.object({
  title: text(2, 180),
  slug: z.string().nullable().optional(),
  summary: text(0, 500).optional().default(""),
  industry: optionalText(),
  client_label: fallback("Sample client"),
  year: optionalText(),
  overview: optionalText(),
  challenge: optionalText(),
  solution: optionalText(),
  results: z.array(metric).optional().default([]),
  images: z.array(z.string()).optional().default([]),
  technologies: z.array(z.string()).optional().default([]),
  featured: z.boolean().optional().default(false),
  order: z.coerce.number().optional().default(0),
  published: z.boolean().optional().default(true),
  is_sample: z.boolean().optional().default(false),
  meta_title: optionalText(),
  meta_description: optionalText(),
})

export const teamSchema = z.object({
  full_name: text(2, 120),
  designation: text(2, 120),
  slug: z.string().nullable().optional(),
  bio: optionalText(),
  portrait_url: optionalText(),
  linkedin_url: optionalText(),
  department: fallback("Leadership"),
  order: z.coerce.number().optional().default(0),
  published: z.boolean().optional().default(true),
  is_placeholder: z.boolean().optional().default(true),
})

export const testimonialSchema = z.object({
  quote: text(8, 8000),
  client_name: text(2, 120),
  designation: optionalText(),
  company: optionalText(),
  portrait_url: optionalText(),
  logo_url: optionalText(),
  featured: z.boolean().optional().default(true),
  order: z.coerce.number().optional().default(0),
  published: z.boolean().optional().default(true),
  is_sample: z.boolean().optional().default(true),
})

export const resourceSchema = z.object({
  title: text(2, 180),
  slug: z.string().nullable().optional(),
  category: text(2, 40),
  excerpt: optionalText(),
  content: optionalText(),
  cover_url: optionalText(),
  author: fallback("Editorial desk (sample)"),
  read_time: fallback("6 min"),
  featured: z.boolean().optional().default(false),
  order: z.coerce.number().optional().default(0),
  published: z.boolean().optional().default(true),
  is_sample: z.boolean().optional().default(false),
  meta_title: optionalText(),
  meta_description: optionalText(),
})

export const jobSchema = z.object({
  title: text(2, 160),
  slug: z.string().nullable().optional(),
  department: optionalText(),
  location: optionalText(),
  employment_type: fallback("Full-time"),
  description: optionalText(),
  requirements: z.array(z.string()).optional().default([]),
  order: z.coerce.number().optional().default(0),
  published: z.boolean().optional().default(true),
  is_sample: z.boolean().optional().default(false),
})

export const inquirySchema = z.object({
  name: text(2, 120),
  email: z.string().email(),
  company: text(0, 160).optional().default(""),
  phone: text(0, 40).optional().default(""),
  service: text(0, 160).optional().default(""),
  budget: text(0, 80).optional().default(""),
  message: text(10, 5000),
  status: z.enum(["new", "in_review", "closed"]).optional().default("new"),
  is_sample: z.boolean().optional().default(false),
  fax_number: optionalText(),
})

export const applicationSchema = z.object({
  job_id: optionalText(),
  job_title: optionalText(),
  name: text(2, 120),
  email: z.string().email(),
  phone: text(0, 40).optional().default(""),
  portfolio_url: optionalText(),
  cover_letter: text(10, 5000),
  resume_url: optionalText(),
  status: z.enum(["new", "reviewing", "archived"]).optional().default("new"),
  is_sample: z.boolean().optional().default(false),
  fax_number: optionalText(),
})

export const loginSchema = z.object({
  email: z.string().email(),
  password: text(1, 200),
})

export const passwordSchema = z.object({
  current_password: text(1, 200),
  new_password: text(8, 200),
})

const socials = z.object({
  linkedin: optionalText(),
  x: optionalText(),
  github: optionalText(),
  facebook: optionalText(),
  instagram: optionalText(),
  youtube: optionalText(),
})

export const settingsSchema = z.object({
  company_name: fallback("FutureSolutionAI"),
  legal_name: fallback("FutureSolutionAI"),
  tagline: optionalText(),
  description: optionalText(),
  footer_blurb: optionalText(),
  demo_notice: optionalText(),
  email: optionalText(),
  phone: optionalText(),
  address: optionalText(),
  hours: optionalText(),
  contact_is_placeholder: z.boolean().optional().default(true),
  socials: socials.optional().default({ linkedin: "", x: "", github: "", facebook: "", instagram: "", youtube: "" }),
  hero: z
    .object({
      eyebrow: optionalText(),
      headline: optionalText(),
      highlight: optionalText(),
      description: optionalText(),
      primary_label: fallback("Explore services"),
      primary_href: fallback("/services"),
      secondary_label: fallback("Start a project"),
      secondary_href: fallback("/contact"),
      image_url: optionalText(),
    })
    .optional(),
  stats: z
    .array(
      z.object({
        label: z.string(),
        value: z.coerce.number(),
        suffix: optionalText(),
        prefix: optionalText(),
        is_placeholder: z.boolean().optional().default(true),
      }),
    )
    .optional()
    .default([]),
  clients: z.array(z.object({ name: z.string(), is_placeholder: z.boolean().optional().default(true) })).optional().default([]),
  technologies: z.array(z.object({ category: z.string(), items: z.array(z.string()).optional().default([]) })).optional().default([]),
  gallery: z
    .array(z.object({ url: z.string(), caption: optionalText(), is_placeholder: z.boolean().optional().default(true) }))
    .optional()
    .default([]),
  culture_points: z.array(z.object({ title: z.string(), description: optionalText() })).optional().default([]),
  about: z
    .object({
      mission: optionalText(),
      vision: optionalText(),
      story_title: optionalText(),
      story: z.array(z.string()).optional().default([]),
      values: z.array(z.object({ title: z.string(), description: optionalText() })).optional().default([]),
    })
    .optional(),
  homepage_copy: z.record(z.string()).optional().default({}),
  careers_intro: optionalText(),
  legal: z.object({ privacy: optionalText(), terms: optionalText() }).optional(),
  seo: z.object({ title: fallback("FutureSolutionAI"), description: optionalText(), keywords: optionalText() }).optional(),
  is_sample: z.boolean().optional().default(true),
})
