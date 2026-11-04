import { PortfolioPage } from "@/views/library"
import { pageMetadata } from "@/lib/seo"
import { copyOf } from "@/services/format"
import { getNavigation, listPublished } from "@/server/content"
import type { Project } from "@/services/types"

export function generateMetadata() {
  return pageMetadata({ title: "Portfolio", description: copyOf(getNavigation().settings.homepage_copy, "projects_text"), path: "/work" })
}

export default function Page() {
  return <PortfolioPage projects={listPublished<Project>("projects")} />
}
