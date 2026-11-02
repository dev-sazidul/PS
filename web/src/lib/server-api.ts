import { cache } from "react"

function origin() {
  return (process.env.API_INTERNAL_URL || "http://127.0.0.1:8000").replace(/\/$/, "")
}

export const serverGet = cache(async <T,>(path: string): Promise<T | null> => {
  try {
    const response = await fetch(`${origin()}/api/v1${path}`, { next: { revalidate: 30 } })
    if (!response.ok) return null
    return (await response.json()) as T
  } catch {
    return null
  }
})
