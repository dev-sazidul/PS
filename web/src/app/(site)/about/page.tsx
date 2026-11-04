import { AboutPage } from "@/views/site"
import { pageMetadata } from "@/lib/seo"
import { getHomepage } from "@/server/content"

export function generateMetadata() {
  const { settings } = getHomepage()
  return pageMetadata({ title: `About ${settings.company_name || "FutureSolutionAI"}`, description: settings.description || "", path: "/about", image: settings.hero.image_url })
}

export default function Page() {
  return <AboutPage data={getHomepage()} />
}
