import { LeadershipPage } from "@/views/library"
import { pageMetadata } from "@/lib/seo"
import { copyOf } from "@/services/format"
import { getNavigation, listPublished } from "@/server/content"
import type { TeamMember } from "@/services/types"

export function generateMetadata() {
  return pageMetadata({ title: "Leadership", description: copyOf(getNavigation().settings.homepage_copy, "team_text"), path: "/leadership" })
}

export default function Page() {
  return <LeadershipPage team={listPublished<TeamMember>("team")} />
}
