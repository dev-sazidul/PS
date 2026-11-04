import { ProductsPage } from "@/views/site"
import { pageMetadata } from "@/lib/seo"
import { copyOf } from "@/services/format"
import { getNavigation, listPublished } from "@/server/content"
import type { Product } from "@/services/types"

export function generateMetadata() {
  return pageMetadata({ title: "Products", description: copyOf(getNavigation().settings.homepage_copy, "products_text"), path: "/products" })
}

export default function Page() {
  return <ProductsPage products={listPublished<Product>("products")} />
}
