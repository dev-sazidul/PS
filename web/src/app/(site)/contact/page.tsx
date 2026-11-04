import { ContactPage } from "@/views/library"
import { pageMetadata } from "@/lib/seo"
import { copyOf } from "@/services/format"
import { getNavigation } from "@/server/content"

export function generateMetadata() {
  return pageMetadata({ title: "Contact", description: copyOf(getNavigation().settings.homepage_copy, "contact_text"), path: "/contact" })
}

export default function Page() {
  return <ContactPage />
}
