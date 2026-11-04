import { notFound } from "next/navigation"
import { ResourceForm } from "@/admin/ResourceForm"
import { findResource } from "@/admin/resources"
import { getDocument } from "@/server/repository"
import { requireAdminPage } from "@/server/session"
import { findSpec } from "@/server/specs"

export default async function ResourceEditPage({ params }: { params: Promise<{ resource: string; id: string }> }) {
  await requireAdminPage()
  const { resource, id } = await params
  const config = findResource(resource)
  const target = findSpec(resource)
  if (!config || !target || target.submission) notFound()
  const doc = id === "new" ? null : getDocument<Record<string, unknown>>(target, id, { includeUnpublished: true })
  if (id !== "new" && !doc) notFound()
  // Keyed by id so moving between records starts from that record's data.
  return <ResourceForm key={id} resourceKey={config.key} id={id} initial={doc} />
}
