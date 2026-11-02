import { PortfolioPage } from "@/views/library"
import { makeIndex } from "@/lib/routes"
import { copyOf } from "@/services/format"
import type { Navigation, Page, Project } from "@/services/types"

const route = makeIndex<Page<Project>>({
  Component: PortfolioPage,
  apiPath: "/projects?page_size=100",
  path: "/work",
  meta: (_data, nav: Navigation | null) => ({
    title: "Portfolio",
    description: copyOf(nav?.settings.homepage_copy, "projects_text"),
  }),
})

export const generateMetadata = route.generateMetadata
export default route.Page
