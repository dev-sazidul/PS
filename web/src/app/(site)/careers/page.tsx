import { CareersPage } from "@/views/library"
import { makeIndex } from "@/lib/routes"
import type { Job, Navigation, Page } from "@/services/types"

const route = makeIndex<Page<Job>>({
  Component: CareersPage,
  apiPath: "/job-openings?page_size=100",
  path: "/careers",
  meta: (_data, nav: Navigation | null) => ({
    title: "Careers",
    description: nav?.settings.careers_intro || "",
    image: nav?.settings.gallery[2]?.url,
  }),
})

export const generateMetadata = route.generateMetadata
export default route.Page
