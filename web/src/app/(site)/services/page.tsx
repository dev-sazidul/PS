import { ServicesPage } from "@/views/site"
import { makeIndex } from "@/lib/routes"
import { copyOf } from "@/services/format"
import type { Navigation, Page, Service } from "@/services/types"

const route = makeIndex<Page<Service>>({
  Component: ServicesPage,
  apiPath: "/services?page_size=100",
  path: "/services",
  meta: (_data, nav: Navigation | null) => ({
    title: "Services",
    description: copyOf(nav?.settings.homepage_copy, "services_text"),
  }),
})

export const generateMetadata = route.generateMetadata
export default route.Page
