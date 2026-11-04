import { CursorMascot } from "@/components/cursor/CursorMascot"
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { RouteEffects } from "@/layouts/SiteLayout"
import { NavigationProvider } from "@/lib/navigation"
import { JsonLd, organizationLd } from "@/lib/structured"
import { getNavigation } from "@/server/content"

// Pages read SQLite on every request, so an admin edit appears on the next page load.
export const dynamic = "force-dynamic"

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const navigation = getNavigation()
  return (
    <NavigationProvider value={navigation}>
      <JsonLd data={organizationLd(navigation.settings)} />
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
    </NavigationProvider>
  )
}
