import { notFound } from "next/navigation"
import type { Metadata } from "next"
import type { ComponentType, ReactNode } from "react"
import { SeedProvider } from "@/lib/seed"
import { pageMetadata } from "@/lib/seo"
import { JsonLd } from "@/lib/structured"
import { serverGet } from "@/lib/server-api"
import type { Navigation } from "@/services/types"

type MetaInput = { title: string; description: string; image?: string }

export function makeIndex<T>(config: {
  Component: ComponentType
  apiPath: string
  path: string
  meta: (data: T | null, nav: Navigation | null) => MetaInput
  jsonLd?: (data: T) => unknown
}) {
  async function load() {
    const [data, nav] = await Promise.all([serverGet<T>(config.apiPath), serverGet<Navigation>("/navigation")])
    return { data, nav }
  }
  return {
    async generateMetadata(): Promise<Metadata> {
      const { data, nav } = await load()
      return pageMetadata({ ...config.meta(data, nav), path: config.path })
    },
    async Page() {
      const { data, nav } = await load()
      const entries: Record<string, unknown | null> = {}
      if (data) entries[config.apiPath] = data
      return (
        <>
          {data && config.jsonLd ? <JsonLd data={config.jsonLd(data)} /> : null}
          <SeedProvider entries={entries} navigation={nav}>
            <config.Component />
          </SeedProvider>
        </>
      )
    },
  }
}

export function makeDetail<T>(config: {
  Component: ComponentType
  base: string
  api: (slug: string) => string
  extras?: (slug: string) => string[]
  meta: (item: T) => MetaInput
  jsonLd?: (item: T, path: string) => unknown
}) {
  return {
    async generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
      const { slug } = await params
      const item = await serverGet<T>(config.api(slug))
      if (!item) return { title: "Not found", robots: { index: false, follow: false } }
      return pageMetadata({ ...config.meta(item), path: `${config.base}/${slug}` })
    },
    async Page({ params }: { params: Promise<{ slug: string }> }) {
      const { slug } = await params
      const [item, nav] = await Promise.all([serverGet<T>(config.api(slug)), serverGet<Navigation>("/navigation")])
      if (!item) notFound()
      const extras = config.extras?.(slug) ?? []
      const extraData = await Promise.all(extras.map((path) => serverGet(path)))
      const entries: Record<string, unknown | null> = { [config.api(slug)]: item }
      extras.forEach((path, index) => {
        entries[path] = extraData[index]
      })
      const path = `${config.base}/${slug}`
      return (
        <>
          {config.jsonLd ? <JsonLd data={config.jsonLd(item, path)} /> : null}
          <SeedProvider entries={entries} navigation={nav}>
            <config.Component />
          </SeedProvider>
        </>
      )
    },
  }
}

export function StaticPage({ children }: { children: ReactNode }) {
  return children
}
