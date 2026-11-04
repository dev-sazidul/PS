import { ServicesPage } from "@/views/site"
import { pageMetadata } from "@/lib/seo"
import { copyOf } from "@/services/format"
import { getNavigation, listPublished } from "@/server/content"
import type { Service } from "@/services/types"

export function generateMetadata() {
  return pageMetadata({ title: "Services", description: copyOf(getNavigation().settings.homepage_copy, "services_text"), path: "/services" })
}

export default function Page() {
  return <ServicesPage services={listPublished<Service>("services")} />
}
