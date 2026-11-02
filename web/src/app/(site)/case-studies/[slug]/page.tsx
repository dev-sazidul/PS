import { CaseStudyDetailPage } from "@/views/library"
import { makeDetail } from "@/lib/routes"
import { absoluteUrl } from "@/lib/seo"
import { breadcrumbLd } from "@/lib/structured"
import type { CaseStudy } from "@/services/types"

const route = makeDetail<CaseStudy>({
  Component: CaseStudyDetailPage,
  base: "/case-studies",
  api: (slug) => `/case-studies/${slug}`,
  extras: (slug) => [`/projects/${slug}`],
  meta: (item) => ({
    title: item.meta_title || item.title,
    description: item.meta_description || item.summary,
    image: item.images[0],
  }),
  jsonLd: (item, path) => [
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Case studies", path: "/case-studies" },
      { name: item.title, path },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: item.title,
      description: item.summary,
      url: absoluteUrl(path),
      image: item.images[0] ? absoluteUrl(item.images[0]) : undefined,
    },
  ],
})

export const generateMetadata = route.generateMetadata
export default route.Page
