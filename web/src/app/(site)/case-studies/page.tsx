import { CaseStudiesPage } from "@/views/library"
import { makeIndex } from "@/lib/routes"
import type { CaseStudy, Page } from "@/services/types"

const route = makeIndex<Page<CaseStudy>>({
  Component: CaseStudiesPage,
  apiPath: "/case-studies?page_size=100",
  path: "/case-studies",
  meta: () => ({
    title: "Case studies",
    description: "Sample and published case studies from FutureSolutionAI.",
  }),
})

export const generateMetadata = route.generateMetadata
export default route.Page
