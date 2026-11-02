import { ContactPage } from "@/views/library"
import { SeedProvider } from "@/lib/seed"
import { copyOf } from "@/services/format"
import { pageMetadata } from "@/lib/seo"
import { serverGet } from "@/lib/server-api"
import type { Navigation } from "@/services/types"

export async function generateMetadata() {
  const nav = await serverGet<Navigation>("/navigation")
  return pageMetadata({
    title: "Contact",
    description: copyOf(nav?.settings.homepage_copy, "contact_text"),
    path: "/contact",
  })
}

export default async function Page() {
  const nav = await serverGet<Navigation>("/navigation")
  return (
    <SeedProvider entries={{}} navigation={nav}>
      <ContactPage />
    </SeedProvider>
  )
}
