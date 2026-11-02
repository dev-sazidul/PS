const cache = new Map<string, unknown>()
const inflight = new Map<string, Promise<unknown>>()

export const TOKEN_KEY = "fsolution_admin_token"

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "/api/v1").replace(/\/$/, "")

export class ApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = "ApiError"
    this.status = status
  }
}

function detailMessage(payload: unknown, fallback: string) {
  if (!payload || typeof payload !== "object" || !("detail" in payload)) return fallback
  const detail = (payload as { detail?: unknown }).detail
  if (typeof detail === "string") return detail
  if (Array.isArray(detail)) {
    return detail
      .map((item) => {
        if (item && typeof item === "object" && "msg" in item) return String(item.msg)
        return String(item)
      })
      .join("; ")
  }
  return fallback
}

export async function api<T>(path: string, options: RequestInit = {}, auth = false): Promise<T> {
  const headers = new Headers(options.headers)
  if (options.body && !(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json")
  }
  if (auth) {
    const token = localStorage.getItem(TOKEN_KEY)
    if (token) headers.set("Authorization", `Bearer ${token}`)
  }
  const response = await fetch(`${API_URL}${path}`, { ...options, headers })
  if (response.status === 204) return undefined as T
  const payload = await response.json().catch(() => null)
  if (!response.ok) {
    if (response.status === 401 && auth && !path.startsWith("/auth/login")) {
      localStorage.removeItem(TOKEN_KEY)
      if (!window.location.pathname.startsWith("/admin/login")) window.location.assign("/admin/login")
    }
    throw new ApiError(response.status, detailMessage(payload, response.statusText || "Request failed"))
  }
  return payload as T
}

export function peek<T>(path: string): T | undefined {
  return cache.get(path) as T | undefined
}

export function clearCache(path?: string) {
  if (!path) {
    cache.clear()
    return
  }
  cache.delete(path)
}

export async function apiGet<T>(path: string, fresh = false): Promise<T> {
  if (!fresh && cache.has(path)) return cache.get(path) as T
  if (!fresh && inflight.has(path)) return inflight.get(path) as Promise<T>
  const request = api<T>(path)
    .then((data) => {
      cache.set(path, data)
      inflight.delete(path)
      return data
    })
    .catch((error: unknown) => {
      inflight.delete(path)
      throw error
    })
  inflight.set(path, request)
  return request
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError
}
