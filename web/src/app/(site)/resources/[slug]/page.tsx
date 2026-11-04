import { notFound } from "next/navigation"
import { ResourceDetailPage } from "@/views/library"
import { notFoundMetadata, pageMetadata, type SlugProps } from "@/lib/seo"
import { articleLd, breadcrumbLd, JsonLd } from "@/lib/structured"
import { getPublished } from "@/server/content"
import type { Resource } from "@/services/types"

export async function generateMetadata({ params }: SlugProps) {
  const { slug } = await params
  const item = getPublished<Resource>("resources", slug)
  if (!item) return notFoundMetadata
  return pageMetadata({ title: item.meta_title || item.title, description: item.meta_description || item.excerpt, path: `/resources/${slug}`, image: item.cover_url })
}

export default async function Page({ params }: SlugProps) {
  const { slug } = await params
  const item = getPublished<Resource>("resources", slug)
  if (!item) notFound()
  const path = `/resources/${slug}`
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Resources", path: "/resources" },
            { name: item.title, path },
          ]),
          articleLd(item, path),
        ]}
      />
      <ResourceDetailPage item={item} />
    </>
  )
}
