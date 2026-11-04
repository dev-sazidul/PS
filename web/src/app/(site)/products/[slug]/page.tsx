import { notFound } from "next/navigation"
import { ProductDetailPage } from "@/views/site"
import { absoluteUrl, notFoundMetadata, pageMetadata, type SlugProps } from "@/lib/seo"
import { breadcrumbLd, JsonLd } from "@/lib/structured"
import { getPublished } from "@/server/content"
import type { Product } from "@/services/types"

export async function generateMetadata({ params }: SlugProps) {
  const { slug } = await params
  const item = getPublished<Product>("products", slug)
  if (!item) return notFoundMetadata
  return pageMetadata({ title: item.meta_title || item.name, description: item.meta_description || item.summary, path: `/products/${slug}`, image: item.screenshot_url })
}

export default async function Page({ params }: SlugProps) {
  const { slug } = await params
  const item = getPublished<Product>("products", slug)
  if (!item) notFound()
  const path = `/products/${slug}`
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: item.name, path },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: item.name,
            description: item.meta_description || item.summary,
            applicationCategory: item.category,
            url: absoluteUrl(path),
            image: item.screenshot_url ? absoluteUrl(item.screenshot_url) : undefined,
          },
        ]}
      />
      <ProductDetailPage item={item} />
    </>
  )
}
