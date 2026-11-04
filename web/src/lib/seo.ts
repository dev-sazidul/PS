import type { Metadata } from "next"

export const notFoundMetadata: Metadata = { title: "Not found", robots: { index: false, follow: false } }

export type SlugProps = { params: Promise<{ slug: string }> }

export function siteOrigin() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "")
}

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//.test(path)) return path
  const normalized = path.startsWith("/") ? path : `/${path}`
  return `${siteOrigin()}${normalized === "/" ? "/" : normalized}`
}

export function pageMetadata({ title, description, path, image }: { title: string; description: string; path: string; image?: string }): Metadata {
  const brand = process.env.NEXT_PUBLIC_SITE_NAME || "FutureSolutionAI"
  const full = title.includes(brand) ? title : `${title} — ${brand}`
  const url = absoluteUrl(path || "/")
  const imageUrl = image ? absoluteUrl(image) : undefined
  return {
    title: full,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: full,
      description,
      url,
      type: "website",
      siteName: brand,
      images: imageUrl ? [{ url: imageUrl }] : undefined,
    },
    twitter: {
      card: imageUrl ? "summary_large_image" : "summary",
      title: full,
      description,
      images: imageUrl ? [imageUrl] : undefined,
    },
  }
}
