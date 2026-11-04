import { getCurrentAdmin } from "@/server/session"
import { readStoredFile } from "@/server/storage"

// Résumés hold personal data, so they live outside the public folder and need an admin session.
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  if (!(await getCurrentAdmin())) return new Response("Not found", { status: 404 })
  const { file } = await params
  const stored = readStoredFile("resume", file)
  if (!stored) return new Response("Not found", { status: 404 })
  return new Response(new Uint8Array(stored.buffer), {
    headers: {
      "Content-Type": stored.mime,
      "Content-Length": String(stored.buffer.length),
      "Content-Disposition": `attachment; filename="resume-${file}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
    },
  })
}
