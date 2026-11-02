import { absoluteUrl } from "@/lib/seo"
import type { Job, Resource, Service, Settings } from "@/services/types"

export function JsonLd({ data }: { data: unknown }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c")
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}

export function organizationLd(settings: Settings) {
  const url = absoluteUrl("/")
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${url}#organization`,
        name: settings.company_name,
        legalName: settings.legal_name,
        url,
        email: settings.email,
        telephone: settings.phone,
        description: settings.seo.description || settings.description,
        address: settings.address,
        sameAs: Object.values(settings.socials || {}).filter(Boolean),
      },
      {
        "@type": "WebSite",
        "@id": `${url}#website`,
        name: settings.company_name,
        url,
        description: settings.seo.description,
        publisher: { "@id": `${url}#organization` },
      },
    ],
  }
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function serviceLd(item: Service, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: item.meta_title || item.title,
    description: item.meta_description || item.summary,
    url: absoluteUrl(path),
    image: item.image_url ? absoluteUrl(item.image_url) : undefined,
    provider: { "@type": "Organization", name: "FutureSolutionAI", url: absoluteUrl("/") },
  }
}

export function articleLd(item: Resource, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: item.meta_title || item.title,
    description: item.meta_description || item.excerpt,
    url: absoluteUrl(path),
    image: item.cover_url ? absoluteUrl(item.cover_url) : undefined,
    author: { "@type": "Organization", name: item.author || "FutureSolutionAI" },
    publisher: { "@type": "Organization", name: "FutureSolutionAI", url: absoluteUrl("/") },
  }
}

export function jobLd(item: Job, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: item.title,
    description: item.description,
    url: absoluteUrl(path),
    employmentType: item.employment_type,
    jobLocation: { "@type": "Place", address: item.location },
    hiringOrganization: { "@type": "Organization", name: "FutureSolutionAI", sameAs: absoluteUrl("/") },
  }
}
