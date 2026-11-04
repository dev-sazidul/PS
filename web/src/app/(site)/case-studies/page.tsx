import { CaseStudiesPage } from "@/views/library"
import { pageMetadata } from "@/lib/seo"
import { listPublished } from "@/server/content"
import type { CaseStudy } from "@/services/types"

export function generateMetadata() {
  return pageMetadata({ title: "Case studies", description: "Sample and published case studies from FutureSolutionAI.", path: "/case-studies" })
}

export default function Page() {
  return <CaseStudiesPage studies={listPublished<CaseStudy>("case-studies")} />
}
