import { notFound } from "next/navigation"
import { CareersPage } from "@/views/library"
import { notFoundMetadata, pageMetadata, type SlugProps } from "@/lib/seo"
import { JsonLd, jobLd } from "@/lib/structured"
import { getPublished, listPublished } from "@/server/content"
import type { Job } from "@/services/types"

export async function generateMetadata({ params }: SlugProps) {
  const { slug } = await params
  const job = getPublished<Job>("job-openings", slug)
  if (!job) return notFoundMetadata
  return pageMetadata({ title: job.title, description: job.description, path: `/careers/${slug}` })
}

export default async function Page({ params }: SlugProps) {
  const { slug } = await params
  const job = getPublished<Job>("job-openings", slug)
  if (!job) notFound()
  return (
    <>
      <JsonLd data={jobLd(job, `/careers/${slug}`)} />
      <CareersPage jobs={listPublished<Job>("job-openings")} slug={slug} />
    </>
  )
}
