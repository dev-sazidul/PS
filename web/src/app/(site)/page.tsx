import { HomePage } from "@/views/site"
import { absoluteUrl, pageMetadata } from "@/lib/seo"
import { JsonLd } from "@/lib/structured"
import { getHomepage } from "@/server/content"

export function generateMetadata() {
  const { settings } = getHomepage()
  return pageMetadata({ title: settings.seo.title || "FutureSolutionAI", description: settings.seo.description || "", path: "/", image: settings.hero.image_url })
}

export default function Page() {
  const data = getHomepage()
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", name: data.settings.seo.title, description: data.settings.seo.description, url: absoluteUrl("/") }} />
      <HomePage data={data} />
    </>
  )
}
