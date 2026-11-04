import { LegalPage } from "@/views/library"
import { pageMetadata } from "@/lib/seo"
import { getNavigation } from "@/server/content"

export function generateMetadata() {
  return pageMetadata({ title: "Privacy Policy", description: `Privacy Policy for ${getNavigation().settings.company_name || "FutureSolutionAI"}.`, path: "/privacy" })
}

export default function Page() {
  return <LegalPage kind="privacy" />
}
