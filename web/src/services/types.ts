export type Step = { title: string; description: string }
export type Feature = { title: string; description: string }
export type Metric = { label: string; value: string; is_placeholder?: boolean }

export type Service = {
  id: string
  title: string
  slug: string
  summary: string
  description: string
  icon: string
  image_url: string
  features: string[]
  outcomes: string[]
  process: Step[]
  featured: boolean
  order: number
  published: boolean
  is_sample: boolean
  meta_title?: string
  meta_description?: string
}

export type Industry = {
  id: string
  title: string
  slug: string
  summary: string
  description: string
  icon: string
  image_url: string
  challenges: string[]
  solutions: string[]
  related_services: string[]
  featured: boolean
  published: boolean
  is_sample: boolean
  meta_title?: string
  meta_description?: string
}

export type Product = {
  id: string
  name: string
  slug: string
  tagline: string
  summary: string
  description: string
  logo_url: string
  mark_color: string
  screenshot_url: string
  features: Feature[]
  category: string
  featured: boolean
  published: boolean
  is_sample: boolean
  meta_title?: string
  meta_description?: string
}

export type Project = {
  id: string
  title: string
  slug: string
  summary: string
  description: string
  industry: string
  thumbnail_url: string
  images: string[]
  technologies: string[]
  client_label: string
  year: string
  featured: boolean
  published: boolean
  is_sample: boolean
  meta_title?: string
  meta_description?: string
}

export type CaseStudy = {
  id: string
  title: string
  slug: string
  summary: string
  industry: string
  client_label: string
  year: string
  overview: string
  challenge: string
  solution: string
  results: Metric[]
  images: string[]
  technologies: string[]
  published: boolean
  is_sample: boolean
  meta_title?: string
  meta_description?: string
}

export type TeamMember = {
  id: string
  full_name: string
  designation: string
  slug: string
  bio: string
  portrait_url: string
  linkedin_url: string
  department: string
  published: boolean
  is_placeholder: boolean
}

export type Testimonial = {
  id: string
  quote: string
  client_name: string
  designation: string
  company: string
  portrait_url: string
  featured: boolean
  is_sample: boolean
}

export type Resource = {
  id: string
  title: string
  slug: string
  category: string
  excerpt: string
  content: string
  cover_url: string
  author: string
  read_time: string
  featured: boolean
  published: boolean
  is_sample: boolean
  meta_title?: string
  meta_description?: string
}

export type Job = {
  id: string
  title: string
  slug: string
  department: string
  location: string
  employment_type: string
  description: string
  requirements: string[]
  published: boolean
  is_sample: boolean
}

export type Inquiry = {
  id: string
  name: string
  email: string
  company: string
  phone: string
  service: string
  budget: string
  message: string
  status: "new" | "in_review" | "closed"
  created_at?: string
}

export type Application = {
  id: string
  job_id: string
  job_title: string
  name: string
  email: string
  phone: string
  portfolio_url: string
  cover_letter: string
  resume_url: string
  status: "new" | "reviewing" | "archived"
  created_at?: string
}

export type Stat = {
  label: string
  value: number
  suffix?: string
  prefix?: string
  is_placeholder?: boolean
}

export type Settings = {
  id?: string
  company_name: string
  legal_name: string
  tagline: string
  description: string
  footer_blurb: string
  demo_notice: string
  email: string
  phone: string
  address: string
  hours: string
  contact_is_placeholder: boolean
  socials: Record<string, string>
  hero: {
    eyebrow: string
    headline: string
    highlight: string
    description: string
    primary_label: string
    primary_href: string
    secondary_label: string
    secondary_href: string
    image_url: string
  }
  stats: Stat[]
  clients: { name: string; is_placeholder?: boolean }[]
  technologies: { category: string; items: string[] }[]
  gallery: { url: string; caption: string; is_placeholder?: boolean }[]
  culture_points: { title: string; description: string }[]
  about: {
    mission: string
    vision: string
    story_title: string
    story: string[]
    values: { title: string; description: string }[]
  }
  homepage_copy: Record<string, string>
  careers_intro: string
  legal: { privacy: string; terms: string }
  seo: { title: string; description: string; keywords?: string }
  is_sample: boolean
}

export type Page<T> = {
  items: T[]
  total: number
  page: number
  page_size: number
}

export type Navigation = {
  settings: Settings
  services: Service[]
  industries: Industry[]
  products: Product[]
  resources: Resource[]
}

export type HomePayload = {
  settings: Settings
  services: Service[]
  industries: Industry[]
  products: Product[]
  projects: Project[]
  case_studies: CaseStudy[]
  team: TeamMember[]
  testimonials: Testimonial[]
  resources: Resource[]
  jobs: Job[]
}

export type Analytics = {
  counts: Record<string, number>
  inquiries: { total: number; new: number; in_review: number }
  applications: { total: number; new: number }
  recent_inquiries: Inquiry[]
  note: string
}

export type AdminProfile = {
  email: string
  name: string
  role: string
}
