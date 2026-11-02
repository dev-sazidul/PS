import { CursorMascot } from "@/components/cursor/CursorMascot"
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { ApiUnavailable, RouteEffects } from "@/layouts/SiteLayout"
import { serverGet } from "@/lib/server-api"
import { JsonLd, organizationLd } from "@/lib/structured"
import type { Navigation } from "@/services/types"

export const dynamic = "force-dynamic"

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const navigation = await serverGet<Navigation>("/navigation")
  if (!navigation) return <ApiUnavailable />
  return (
    <>
      {navigation.settings ? <JsonLd data={organizationLd(navigation.settings)} /> : null}
      <div className="min-h-screen overflow-x-clip">
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Navbar navigation={navigation} />
        <main id="main">{children}</main>
        <Footer navigation={navigation} />
        <CursorMascot />
        <RouteEffects />
      </div>
    </>
  )
}
