import { IndustriesPage } from "@/views/site"
import { makeIndex } from "@/lib/routes"
import { copyOf } from "@/services/format"
import type { Industry, Navigation, Page } from "@/services/types"

const route = makeIndex<Page<Industry>>({
  Component: IndustriesPage,
  apiPath: "/industries?page_size=100",
  path: "/industries",
  meta: (_data, nav: Navigation | null) => ({
    title: "Industries",
    description: copyOf(nav?.settings.homepage_copy, "industries_text"),
  }),
})

export const generateMetadata = route.generateMetadata
export default route.Page
