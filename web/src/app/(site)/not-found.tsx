import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Page not found",
  description: "The address may have changed, or the page was never published.",
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <section className="dark-band grain relative overflow-hidden text-cream">
      <div className="blob blob-teal right-[-10%] top-[-10%] h-[40vw] w-[40vw] max-h-[600px] max-w-[600px]" />
      <div className="container-page relative z-[2] flex min-h-[100svh] flex-col justify-center py-32">
        <p className="font-mono text-sm text-gold-2">Error 404</p>
        <h1 className="display text-display-1 mt-4 max-w-[12ch] text-cream">This page is not on the map.</h1>
        <p className="text-lead mt-6 max-w-lg text-cream/70">The address may have changed, or the page was never published.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="/" className="inline-flex items-center justify-center rounded-full bg-cream px-6 py-3.5 text-[15px] font-medium text-ink md:px-7 md:py-4">
            Back home
          </a>
          <a href="/contact" className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3.5 text-[15px] font-medium text-cream md:px-7 md:py-4">
            Contact us
          </a>
        </div>
      </div>
    </section>
  )
}
