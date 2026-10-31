import { iconNames } from "@/components/ui/Icon"

export type SubField = { name: string; label: string; type: "text" | "textarea" | "checkbox" }
export type Field = {
  name: string
  label: string
  type: "text" | "textarea" | "number" | "checkbox" | "select" | "image" | "lines" | "objects" | "markdown"
  options?: string[]
  itemFields?: SubField[]
}
export type ResourceConfig = { key: string; label: string; titleField: string; fields: Field[] }

const common = [
  { name: "order", label: "Order", type: "number" },
  { name: "published", label: "Published", type: "checkbox" },
  { name: "is_sample", label: "Sample content", type: "checkbox" },
  { name: "meta_title", label: "Meta title", type: "text" },
  { name: "meta_description", label: "Meta description", type: "textarea" },
] as const satisfies readonly Field[]

const steps = [{ name: "title", label: "Title", type: "text" }, { name: "description", label: "Description", type: "textarea" }] as const satisfies readonly SubField[]

export const resources: ResourceConfig[] = [
  {
    key: "services",
    label: "Services",
    titleField: "title",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "slug", label: "Slug", type: "text" },
      { name: "summary", label: "Summary", type: "textarea" },
      { name: "description", label: "Description", type: "markdown" },
      { name: "icon", label: "Icon", type: "select", options: iconNames },
      { name: "image_url", label: "Image", type: "image" },
      { name: "features", label: "Features", type: "lines" },
      { name: "outcomes", label: "Outcomes", type: "lines" },
      { name: "process", label: "Process", type: "objects", itemFields: [...steps] },
      { name: "featured", label: "Featured", type: "checkbox" },
      ...common,
    ],
  },
  {
    key: "industries",
    label: "Industries",
    titleField: "title",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "slug", label: "Slug", type: "text" },
      { name: "summary", label: "Summary", type: "textarea" },
      { name: "description", label: "Description", type: "markdown" },
      { name: "icon", label: "Icon", type: "select", options: iconNames },
      { name: "image_url", label: "Image", type: "image" },
      { name: "challenges", label: "Challenges", type: "lines" },
      { name: "solutions", label: "Solutions", type: "lines" },
      { name: "related_services", label: "Related service slugs", type: "lines" },
      { name: "featured", label: "Featured", type: "checkbox" },
      ...common,
    ],
  },
  {
    key: "products",
    label: "Products",
    titleField: "name",
    fields: [
      { name: "name", label: "Name", type: "text" },
      { name: "slug", label: "Slug", type: "text" },
      { name: "tagline", label: "Tagline", type: "text" },
      { name: "summary", label: "Summary", type: "textarea" },
      { name: "description", label: "Description", type: "markdown" },
      { name: "category", label: "Category", type: "text" },
      { name: "mark_color", label: "Mark color", type: "text" },
      { name: "logo_url", label: "Logo", type: "image" },
      { name: "screenshot_url", label: "Screenshot", type: "image" },
      { name: "features", label: "Features", type: "objects", itemFields: [...steps] },
      { name: "featured", label: "Featured", type: "checkbox" },
      ...common,
    ],
  },
  {
    key: "projects",
    label: "Projects",
    titleField: "title",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "slug", label: "Slug", type: "text" },
      { name: "summary", label: "Summary", type: "textarea" },
      { name: "description", label: "Description", type: "markdown" },
      { name: "industry", label: "Industry", type: "text" },
      { name: "client_label", label: "Client label", type: "text" },
      { name: "year", label: "Year", type: "text" },
      { name: "thumbnail_url", label: "Thumbnail", type: "image" },
      { name: "images", label: "Image URLs", type: "lines" },
      { name: "technologies", label: "Technologies", type: "lines" },
      { name: "featured", label: "Featured", type: "checkbox" },
      ...common,
    ],
  },
  {
    key: "case-studies",
    label: "Case studies",
    titleField: "title",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "slug", label: "Slug", type: "text" },
      { name: "summary", label: "Summary", type: "textarea" },
      { name: "industry", label: "Industry", type: "text" },
      { name: "client_label", label: "Client label", type: "text" },
      { name: "year", label: "Year", type: "text" },
      { name: "overview", label: "Overview", type: "markdown" },
      { name: "challenge", label: "Challenge", type: "markdown" },
      { name: "solution", label: "Solution", type: "markdown" },
      {
        name: "results",
        label: "Results",
        type: "objects",
        itemFields: [
          { name: "label", label: "Label", type: "text" },
          { name: "value", label: "Value", type: "text" },
          { name: "is_placeholder", label: "Placeholder figure", type: "checkbox" },
        ],
      },
      { name: "images", label: "Image URLs", type: "lines" },
      { name: "technologies", label: "Technologies", type: "lines" },
      { name: "featured", label: "Featured", type: "checkbox" },
      ...common,
    ],
  },
  {
    key: "team",
    label: "Leadership",
    titleField: "designation",
    fields: [
      { name: "full_name", label: "Full name", type: "text" },
      { name: "designation", label: "Designation", type: "text" },
      { name: "slug", label: "Slug", type: "text" },
      { name: "bio", label: "Biography", type: "textarea" },
      { name: "portrait_url", label: "Portrait", type: "image" },
      { name: "linkedin_url", label: "LinkedIn URL", type: "text" },
      { name: "department", label: "Department", type: "text" },
      { name: "order", label: "Order", type: "number" },
      { name: "published", label: "Published", type: "checkbox" },
      { name: "is_placeholder", label: "Placeholder profile", type: "checkbox" },
    ],
  },
  {
    key: "testimonials",
    label: "Testimonials",
    titleField: "company",
    fields: [
      { name: "quote", label: "Quote", type: "textarea" },
      { name: "client_name", label: "Client name", type: "text" },
      { name: "designation", label: "Designation", type: "text" },
      { name: "company", label: "Company", type: "text" },
      { name: "portrait_url", label: "Portrait", type: "image" },
      { name: "featured", label: "Featured", type: "checkbox" },
      { name: "order", label: "Order", type: "number" },
      { name: "published", label: "Published", type: "checkbox" },
      { name: "is_sample", label: "Sample testimonial", type: "checkbox" },
    ],
  },
  {
    key: "resources",
    label: "Resources",
    titleField: "title",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "slug", label: "Slug", type: "text" },
      {
        name: "category",
        label: "Category",
        type: "select",
        options: ["blog", "insight", "case-study", "news", "whitepaper", "tutorial"],
      },
      { name: "excerpt", label: "Excerpt", type: "textarea" },
      { name: "content", label: "Content", type: "markdown" },
      { name: "cover_url", label: "Cover", type: "image" },
      { name: "author", label: "Author", type: "text" },
      { name: "read_time", label: "Read time", type: "text" },
      { name: "featured", label: "Featured", type: "checkbox" },
      ...common,
    ],
  },
  {
    key: "job-openings",
    label: "Careers",
    titleField: "title",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "slug", label: "Slug", type: "text" },
      { name: "department", label: "Department", type: "text" },
      { name: "location", label: "Location", type: "text" },
      { name: "employment_type", label: "Type", type: "select", options: ["Full-time", "Part-time", "Contract", "Internship"] },
      { name: "description", label: "Description", type: "textarea" },
      { name: "requirements", label: "Requirements", type: "lines" },
      { name: "order", label: "Order", type: "number" },
      { name: "published", label: "Published", type: "checkbox" },
      { name: "is_sample", label: "Sample opening", type: "checkbox" },
    ],
  },
]

export function findResource(key?: string) {
  return resources.find((item) => item.key === key)
}
