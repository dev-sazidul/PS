import { notFound } from "next/navigation"
import { IndustryDetailPage } from "@/views/site"
import { absoluteUrl, notFoundMetadata, pageMetadata, type SlugProps } from "@/lib/seo"
import { breadcrumbLd, JsonLd } from "@/lib/structured"
import { getPublished, listPublished } from "@/server/content"
import type { Industry, Service } from "@/services/types"

export async function generateMetadata({ params }: SlugProps) {
  const { slug } = await params
  const item = getPublished<Industry>("industries", slug)
  if (!item) return notFoundMetadata
  return pageMetadata({ title: item.meta_title || item.title, description: item.meta_description || item.summary, path: `/industries/${slug}`, image: item.image_url })
}

export default async function Page({ params }: SlugProps) {
  const { slug } = await params
  const item = getPublished<Industry>("industries", slug)
  if (!item) notFound()
  const path = `/industries/${slug}`
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
            { name: item.title, path },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: item.meta_title || item.title,
            description: item.meta_description || item.summary,
            url: absoluteUrl(path),
          },
        ]}
      />
      <IndustryDetailPage item={item} services={listPublished<Service>("services")} />
    </>
  )
}
