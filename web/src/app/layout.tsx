import type { Metadata, Viewport } from "next"
import { Providers } from "@/components/Providers"
import { siteOrigin } from "@/lib/seo"
import "@/styles/index.css"

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin()),
  title: "FutureSolutionAI — Software development and IT solutions",
  description: "FutureSolutionAI designs, builds, and looks after custom software, web and mobile products, and operational platforms.",
  applicationName: "FutureSolutionAI",
  icons: { icon: "/favicon.jpg", apple: "/brand/logo.jpg" },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050816",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,300..700,0..100;1,9..144,300..700,0..100&family=Outfit:wght@300..700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
