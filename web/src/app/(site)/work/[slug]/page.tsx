import { ProjectDetailPage } from "@/views/library"
import { makeDetail } from "@/lib/routes"
import { breadcrumbLd } from "@/lib/structured"
import { absoluteUrl } from "@/lib/seo"
import type { Project } from "@/services/types"

const route = makeDetail<Project>({
  Component: ProjectDetailPage,
  base: "/work",
  api: (slug) => `/projects/${slug}`,
  extras: (slug) => [`/case-studies/${slug}`],
  meta: (item) => ({
    title: item.meta_title || item.title,
    description: item.meta_description || item.summary,
    image: item.thumbnail_url || item.images[0],
  }),
  jsonLd: (item, path) => [
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Portfolio", path: "/work" },
      { name: item.title, path },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: item.title,
      description: item.summary,
      url: absoluteUrl(path),
      image: item.thumbnail_url ? absoluteUrl(item.thumbnail_url) : undefined,
    },
  ],
})

export const generateMetadata = route.generateMetadata
export default route.Page
