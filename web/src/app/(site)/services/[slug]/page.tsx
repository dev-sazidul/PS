import { ServiceDetailPage } from "@/views/site"
import { makeDetail } from "@/lib/routes"
import { breadcrumbLd, serviceLd } from "@/lib/structured"
import type { Service } from "@/services/types"

const route = makeDetail<Service>({
  Component: ServiceDetailPage,
  base: "/services",
  api: (slug) => `/services/${slug}`,
  meta: (item) => ({
    title: item.meta_title || item.title,
    description: item.meta_description || item.summary,
    image: item.image_url,
  }),
  jsonLd: (item, path) => [
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: item.title, path },
    ]),
    serviceLd(item, path),
  ],
})

export const generateMetadata = route.generateMetadata
export default route.Page
