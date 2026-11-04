import { z } from "zod"

const text = (min = 0, max = 20000) => z.string().min(min).max(max)
const optionalText = (max = 20000) => text(0, max).default("")
const fallback = (value: string, max = 20000) => text(0, max).default(value)
const flag = (value: boolean) => z.boolean().default(value)
const order = () => z.coerce.number().default(0)
const slug = () => z.string().max(200).nullable().optional()
// Every list has a ceiling so an oversized payload is rejected instead of parsed.
const list = <T extends z.ZodType>(item: T, max = 200) => z.array(item).max(max).default([])
const lines = (max = 200) => list(text(0, 2000), max)

const step = z.object({ title: text(1, 160), description: optionalText() })
const metric = z.object({ label: text(1, 120), value: text(1, 80), is_placeholder: flag(true) })

const seo = {
  meta_title: optionalText(300),
  meta_description: optionalText(1000),
}

export const serviceSchema = z.object({
  title: text(2, 160),
  slug: slug(),
  summary: optionalText(500),
  description: optionalText(),
  icon: fallback("Sparkles", 80),
  image_url: optionalText(2000),
  features: lines(),
  outcomes: lines(),
  process: list(step, 50),
  featured: flag(false),
  order: order(),
  published: flag(true),
  is_sample: flag(false),
  ...seo,
})

export const industrySchema = z.object({
  title: text(2, 160),
  slug: slug(),
  summary: optionalText(500),
  description: optionalText(),
  icon: fallback("Building2", 80),
  image_url: optionalText(2000),
  challenges: lines(),
  solutions: lines(),
  related_services: lines(),
  featured: flag(false),
  order: order(),
  published: flag(true),
  is_sample: flag(false),
  ...seo,
})

export const productSchema = z.object({
  name: text(2, 160),
  slug: slug(),
  tagline: optionalText(),
  summary: optionalText(500),
  description: optionalText(),
  logo_url: optionalText(2000),
  mark_color: fallback("#1b655c", 40),
  screenshot_url: optionalText(2000),
  features: list(step, 50),
  category: optionalText(),
  featured: flag(false),
  order: order(),
  published: flag(true),
  is_sample: flag(false),
  ...seo,
})

export const projectSchema = z.object({
  title: text(2, 180),
  slug: slug(),
  summary: optionalText(500),
  description: optionalText(),
  industry: optionalText(),
  thumbnail_url: optionalText(2000),
  images: lines(50),
  technologies: lines(),
  client_label: fallback("Sample client"),
  year: optionalText(),
  featured: flag(false),
  order: order(),
  published: flag(true),
  is_sample: flag(false),
  ...seo,
})

export const caseStudySchema = z.object({
  title: text(2, 180),
  slug: slug(),
  summary: optionalText(500),
  industry: optionalText(),
  client_label: fallback("Sample client"),
  year: optionalText(),
  overview: optionalText(),
  challenge: optionalText(),
  solution: optionalText(),
  results: list(metric, 50),
  images: lines(50),
  technologies: lines(),
  featured: flag(false),
  order: order(),
  published: flag(true),
  is_sample: flag(false),
  ...seo,
})

export const teamSchema = z.object({
  full_name: text(2, 120),
  designation: text(2, 120),
  slug: slug(),
  bio: optionalText(),
  portrait_url: optionalText(2000),
  linkedin_url: optionalText(2000),
  department: fallback("Leadership"),
  order: order(),
  published: flag(true),
  is_placeholder: flag(true),
})

export const testimonialSchema = z.object({
  quote: text(8, 8000),
  client_name: text(2, 120),
  designation: optionalText(),
  company: optionalText(),
  portrait_url: optionalText(2000),
  logo_url: optionalText(2000),
  featured: flag(true),
  order: order(),
  published: flag(true),
  is_sample: flag(true),
})

export const resourceSchema = z.object({
  title: text(2, 180),
  slug: slug(),
  category: text(2, 40),
  excerpt: optionalText(),
  content: optionalText(100000),
  cover_url: optionalText(2000),
  author: fallback("Editorial desk (sample)"),
  read_time: fallback("6 min"),
  featured: flag(false),
  order: order(),
  published: flag(true),
  is_sample: flag(false),
  ...seo,
})

export const jobSchema = z.object({
  title: text(2, 160),
  slug: slug(),
  department: optionalText(),
  location: optionalText(),
  employment_type: fallback("Full-time"),
  description: optionalText(),
  requirements: lines(),
  order: order(),
  published: flag(true),
  is_sample: flag(false),
})

export const INQUIRY_STATUSES = ["new", "in_review", "closed"] as const
export const APPLICATION_STATUSES = ["new", "reviewing", "archived"] as const

export const inquirySchema = z.object({
  name: text(2, 120),
  email: z.email().max(254),
  company: optionalText(160),
  phone: optionalText(40),
  service: optionalText(160),
  budget: optionalText(80),
  message: text(10, 5000),
  status: z.enum(INQUIRY_STATUSES).default("new"),
  is_sample: flag(false),
})

export const applicationSchema = z.object({
  job_id: optionalText(100),
  job_title: optionalText(200),
  name: text(2, 120),
  email: z.email().max(254),
  phone: optionalText(40),
  portfolio_url: optionalText(500),
  cover_letter: text(10, 5000),
  resume_url: optionalText(500),
  status: z.enum(APPLICATION_STATUSES).default("new"),
  is_sample: flag(false),
})

export const loginSchema = z.object({
  email: z.email().max(254),
  password: text(1, 200),
})

export const passwordSchema = z.object({
  current_password: text(1, 200),
  new_password: text(8, 200),
})

const socials = z.object({
  linkedin: optionalText(500),
  x: optionalText(500),
  github: optionalText(500),
  facebook: optionalText(500),
  instagram: optionalText(500),
  youtube: optionalText(500),
})

export const settingsSchema = z.object({
  company_name: fallback("FutureSolutionAI", 200),
  legal_name: fallback("FutureSolutionAI", 200),
  tagline: optionalText(),
  description: optionalText(),
  footer_blurb: optionalText(),
  demo_notice: optionalText(),
  email: optionalText(254),
  phone: optionalText(80),
  address: optionalText(500),
  hours: optionalText(200),
  contact_is_placeholder: flag(true),
  socials: socials.default({ linkedin: "", x: "", github: "", facebook: "", instagram: "", youtube: "" }),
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
      image_url: optionalText(2000),
    })
    .optional(),
  stats: list(
    z.object({
      label: text(0, 200),
      value: z.coerce.number(),
      suffix: optionalText(40),
      prefix: optionalText(40),
      is_placeholder: flag(true),
    }),
    50,
  ),
  clients: list(z.object({ name: text(0, 200), is_placeholder: flag(true) }), 100),
  technologies: list(z.object({ category: text(0, 200), items: lines(100) }), 50),
  gallery: list(z.object({ url: text(0, 2000), caption: optionalText(500), is_placeholder: flag(true) }), 50),
  culture_points: list(z.object({ title: text(0, 200), description: optionalText() }), 50),
  about: z
    .object({
      mission: optionalText(),
      vision: optionalText(),
      story_title: optionalText(),
      story: lines(50),
      values: list(z.object({ title: text(0, 200), description: optionalText() }), 50),
    })
    .optional(),
  homepage_copy: z.record(z.string().max(100), text(0, 5000)).default({}),
  careers_intro: optionalText(),
  legal: z.object({ privacy: optionalText(100000), terms: optionalText(100000) }).optional(),
  seo: z.object({ title: fallback("FutureSolutionAI", 300), description: optionalText(1000), keywords: optionalText(1000) }).optional(),
  is_sample: flag(true),
})
