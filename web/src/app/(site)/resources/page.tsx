import { ResourcesPage } from "@/views/library"
import { pageMetadata } from "@/lib/seo"
import { listPublished } from "@/server/content"
import type { Resource } from "@/services/types"

export function generateMetadata() {
  return pageMetadata({ title: "Resources", description: "Essays, insights, news, whitepapers, and tutorials from FutureSolutionAI.", path: "/resources" })
}

export default function Page() {
  return <ResourcesPage resources={listPublished<Resource>("resources")} />
}
