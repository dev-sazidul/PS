import { notFound } from "next/navigation"
import { ServiceDetailPage } from "@/views/site"
import { notFoundMetadata, pageMetadata, type SlugProps } from "@/lib/seo"
import { breadcrumbLd, JsonLd, serviceLd } from "@/lib/structured"
import { getPublished } from "@/server/content"
import type { Service } from "@/services/types"

export async function generateMetadata({ params }: SlugProps) {
  const { slug } = await params
  const item = getPublished<Service>("services", slug)
  if (!item) return notFoundMetadata
  return pageMetadata({ title: item.meta_title || item.title, description: item.meta_description || item.summary, path: `/services/${slug}`, image: item.image_url })
}

export default async function Page({ params }: SlugProps) {
  const { slug } = await params
  const item = getPublished<Service>("services", slug)
  if (!item) notFound()
  const path = `/services/${slug}`
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: item.title, path },
          ]),
          serviceLd(item, path),
        ]}
      />
      <ServiceDetailPage item={item} />
    </>
  )
}
