import { notFound } from "next/navigation"
import { CaseStudyDetailPage } from "@/views/library"
import { absoluteUrl, notFoundMetadata, pageMetadata, type SlugProps } from "@/lib/seo"
import { breadcrumbLd, JsonLd } from "@/lib/structured"
import { getPublished } from "@/server/content"
import type { CaseStudy, Project } from "@/services/types"

export async function generateMetadata({ params }: SlugProps) {
  const { slug } = await params
  const item = getPublished<CaseStudy>("case-studies", slug)
  if (!item) return notFoundMetadata
  return pageMetadata({ title: item.meta_title || item.title, description: item.meta_description || item.summary, path: `/case-studies/${slug}`, image: item.images[0] })
}

export default async function Page({ params }: SlugProps) {
  const { slug } = await params
  const study = getPublished<CaseStudy>("case-studies", slug)
  if (!study) notFound()
  const path = `/case-studies/${slug}`
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Case studies", path: "/case-studies" },
            { name: study.title, path },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: study.title,
            description: study.summary,
            url: absoluteUrl(path),
            image: study.images[0] ? absoluteUrl(study.images[0]) : undefined,
          },
        ]}
      />
      <CaseStudyDetailPage study={study} project={getPublished<Project>("projects", slug)} />
    </>
  )
}
