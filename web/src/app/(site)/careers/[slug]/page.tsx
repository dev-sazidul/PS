import { CareersPage } from "@/views/library"
import { SeedProvider } from "@/lib/seed"
import { pageMetadata } from "@/lib/seo"
import { serverGet } from "@/lib/server-api"
import { JsonLd, jobLd } from "@/lib/structured"
import type { Job, Navigation, Page } from "@/services/types"

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const page = await serverGet<Page<Job>>("/job-openings?page_size=100")
  const job = page?.items.find((item) => item.slug === slug)
  return pageMetadata({
    title: job?.title || "Careers",
    description: job?.description || page?.items[0]?.description || "",
    path: `/careers/${slug}`,
  })
}

export default async function CareerRolePage({ params }: Props) {
  const { slug } = await params
  const [data, nav] = await Promise.all([serverGet<Page<Job>>("/job-openings?page_size=100"), serverGet<Navigation>("/navigation")])
  const job = data?.items.find((item) => item.slug === slug)
  return (
    <>
      {job ? <JsonLd data={jobLd(job, `/careers/${slug}`)} /> : null}
      <SeedProvider entries={data ? { "/job-openings?page_size=100": data } : {}} navigation={nav}>
        <CareersPage />
      </SeedProvider>
    </>
  )
}

