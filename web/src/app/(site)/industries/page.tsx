import { IndustriesPage } from "@/views/site"
import { pageMetadata } from "@/lib/seo"
import { copyOf } from "@/services/format"
import { getNavigation, listPublished } from "@/server/content"
import type { Industry } from "@/services/types"

export function generateMetadata() {
  return pageMetadata({ title: "Industries", description: copyOf(getNavigation().settings.homepage_copy, "industries_text"), path: "/industries" })
}

export default function Page() {
  return <IndustriesPage industries={listPublished<Industry>("industries")} />
}
