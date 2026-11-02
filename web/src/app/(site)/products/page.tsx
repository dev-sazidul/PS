import { ProductsPage } from "@/views/site"
import { makeIndex } from "@/lib/routes"
import { copyOf } from "@/services/format"
import type { Navigation, Page, Product } from "@/services/types"

const route = makeIndex<Page<Product>>({
  Component: ProductsPage,
  apiPath: "/products?page_size=100",
  path: "/products",
  meta: (_data, nav: Navigation | null) => ({
    title: "Products",
    description: copyOf(nav?.settings.homepage_copy, "products_text"),
  }),
})

export const generateMetadata = route.generateMetadata
export default route.Page
