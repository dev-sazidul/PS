import { HomePage } from "@/views/site"
import { makeIndex } from "@/lib/routes"
import type { HomePayload } from "@/services/types"

const route = makeIndex<HomePayload>({
  Component: HomePage,
  apiPath: "/homepage",
  path: "/",
  meta: (data) => ({
    title: data?.settings.seo.title || "FutureSolutionAI",
    description: data?.settings.seo.description || "",
    image: data?.settings.hero.image_url,
  }),
  jsonLd: (data) => ({
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: data.settings.seo.title,
    description: data.settings.seo.description,
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  }),
})

export const generateMetadata = route.generateMetadata
export default route.Page
