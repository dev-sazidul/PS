import { LeadershipPage } from "@/views/library"
import { makeIndex } from "@/lib/routes"
import { copyOf } from "@/services/format"
import type { Navigation, Page, TeamMember } from "@/services/types"

const route = makeIndex<Page<TeamMember>>({
  Component: LeadershipPage,
  apiPath: "/team?page_size=100",
  path: "/leadership",
  meta: (_data, nav: Navigation | null) => ({
    title: "Leadership",
    description: copyOf(nav?.settings.homepage_copy, "team_text"),
  }),
})

export const generateMetadata = route.generateMetadata
export default route.Page
