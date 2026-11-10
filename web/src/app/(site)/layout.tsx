import { Suspense } from "react"
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics"
import { CursorMascot } from "@/components/cursor/CursorMascot"
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { RouteEffects } from "@/layouts/SiteLayout"
import { GA_MEASUREMENT_ID } from "@/lib/analytics"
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
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: false });`,
        }}
      />
      <Suspense fallback={null}>
        <GoogleAnalytics />
      </Suspense>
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
