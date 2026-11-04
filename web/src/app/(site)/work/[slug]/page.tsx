import { notFound } from "next/navigation"
import { ProjectDetailPage } from "@/views/library"
import { absoluteUrl, notFoundMetadata, pageMetadata, type SlugProps } from "@/lib/seo"
import { breadcrumbLd, JsonLd } from "@/lib/structured"
import { getPublished } from "@/server/content"
import type { CaseStudy, Project } from "@/services/types"

export async function generateMetadata({ params }: SlugProps) {
  const { slug } = await params
  const item = getPublished<Project>("projects", slug)
  if (!item) return notFoundMetadata
  return pageMetadata({ title: item.meta_title || item.title, description: item.meta_description || item.summary, path: `/work/${slug}`, image: item.thumbnail_url || item.images[0] })
}

export default async function Page({ params }: SlugProps) {
  const { slug } = await params
  const project = getPublished<Project>("projects", slug)
  if (!project) notFound()
  const path = `/work/${slug}`
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/work" },
            { name: project.title, path },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: project.title,
            description: project.summary,
            url: absoluteUrl(path),
            image: project.thumbnail_url ? absoluteUrl(project.thumbnail_url) : undefined,
          },
        ]}
      />
      <ProjectDetailPage project={project} study={getPublished<CaseStudy>("case-studies", slug)} />
    </>
  )
}
