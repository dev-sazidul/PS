import { ResourcesPage } from "@/views/library"
import { makeIndex } from "@/lib/routes"
import type { Page, Resource } from "@/services/types"

const route = makeIndex<Page<Resource>>({
  Component: ResourcesPage,
  apiPath: "/resources?page_size=100",
  path: "/resources",
  meta: () => ({
    title: "Resources",
    description: "Essays, insights, news, whitepapers, and tutorials from FutureSolutionAI.",
  }),
})

export const generateMetadata = route.generateMetadata
export default route.Page
