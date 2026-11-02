import { ResourceDetailPage } from "@/views/library"
import { makeDetail } from "@/lib/routes"
import { articleLd, breadcrumbLd } from "@/lib/structured"
import type { Resource } from "@/services/types"

const route = makeDetail<Resource>({
  Component: ResourceDetailPage,
  base: "/resources",
  api: (slug) => `/resources/${slug}`,
  meta: (item) => ({
    title: item.meta_title || item.title,
    description: item.meta_description || item.excerpt,
    image: item.cover_url,
  }),
  jsonLd: (item, path) => [
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Resources", path: "/resources" },
      { name: item.title, path },
    ]),
    articleLd(item, path),
  ],
})

export const generateMetadata = route.generateMetadata
export default route.Page
