import { LegalPage } from "@/views/library"
import { pageMetadata } from "@/lib/seo"
import { getNavigation } from "@/server/content"

export function generateMetadata() {
  return pageMetadata({ title: "Terms & Conditions", description: `Terms & Conditions for ${getNavigation().settings.company_name || "FutureSolutionAI"}.`, path: "/terms" })
}

export default function Page() {
  return <LegalPage kind="terms" />
}
