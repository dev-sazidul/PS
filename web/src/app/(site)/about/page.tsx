import { AboutPage } from "@/views/site"
import { makeIndex } from "@/lib/routes"
import type { HomePayload } from "@/services/types"

const route = makeIndex<HomePayload>({
  Component: AboutPage,
  apiPath: "/homepage",
  path: "/about",
  meta: (data) => ({
    title: `About ${data?.settings.company_name || "FutureSolutionAI"}`,
    description: data?.settings.description || "",
    image: data?.settings.hero.image_url,
  }),
})

export const generateMetadata = route.generateMetadata
export default route.Page
