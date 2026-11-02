import { ProductDetailPage } from "@/views/site"
import { makeDetail } from "@/lib/routes"
import { absoluteUrl } from "@/lib/seo"
import { breadcrumbLd } from "@/lib/structured"
import type { Product } from "@/services/types"

const route = makeDetail<Product>({
  Component: ProductDetailPage,
  base: "/products",
  api: (slug) => `/products/${slug}`,
  meta: (item) => ({
    title: item.meta_title || item.name,
    description: item.meta_description || item.summary,
    image: item.screenshot_url,
  }),
  jsonLd: (item, path) => [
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
  ],
})

export const generateMetadata = route.generateMetadata
export default route.Page
