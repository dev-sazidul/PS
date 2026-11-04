import { CareersPage } from "@/views/library"
import { pageMetadata } from "@/lib/seo"
import { getNavigation, listPublished } from "@/server/content"
import type { Job } from "@/services/types"

export function generateMetadata() {
  const { settings } = getNavigation()
  return pageMetadata({ title: "Careers", description: settings.careers_intro || "", path: "/careers", image: settings.gallery[2]?.url })
}

export default function Page() {
  return <CareersPage jobs={listPublished<Job>("job-openings")} />
}
