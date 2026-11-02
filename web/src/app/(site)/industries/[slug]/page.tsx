import { IndustryDetailPage } from "@/views/site"
import { makeDetail } from "@/lib/routes"
import { breadcrumbLd } from "@/lib/structured"
import { absoluteUrl } from "@/lib/seo"
import type { Industry } from "@/services/types"

const route = makeDetail<Industry>({
  Component: IndustryDetailPage,
  base: "/industries",
  api: (slug) => `/industries/${slug}`,
  extras: () => ["/services?page_size=100"],
  meta: (item) => ({
    title: item.meta_title || item.title,
    description: item.meta_description || item.summary,
    image: item.image_url,
  }),
  jsonLd: (item, path) => [
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
      { name: item.title, path },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: item.meta_title || item.title,
      description: item.meta_description || item.summary,
      url: absoluteUrl(path),
    },
  ],
})

export const generateMetadata = route.generateMetadata
export default route.Page
