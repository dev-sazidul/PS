import { LegalPage } from "@/views/library"
import { SeedProvider } from "@/lib/seed"
import { pageMetadata } from "@/lib/seo"
import { serverGet } from "@/lib/server-api"
import type { Navigation } from "@/services/types"

export async function generateMetadata() {
  const nav = await serverGet<Navigation>("/navigation")
  return pageMetadata({
    title: "Terms & Conditions",
    description: `Terms & Conditions for ${nav?.settings.company_name || "FutureSolutionAI"}.`,
    path: "/terms",
  })
}

export default async function Page() {
  const nav = await serverGet<Navigation>("/navigation")
  return (
    <SeedProvider entries={{}} navigation={nav}>
      <LegalPage kind="terms" />
    </SeedProvider>
  )
}
