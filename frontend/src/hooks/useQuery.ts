import { useCallback, useEffect, useState } from "react"
import { api, apiGet, clearCache, isApiError, peek } from "@/services/api"

type Options = {
  auth?: boolean
  ignoreNotFound?: boolean
}

export function useQuery<T>(path: string | null, options: Options = {}) {
  const auth = Boolean(options.auth)
  const ignoreNotFound = Boolean(options.ignoreNotFound)
  const cached = path && !auth ? peek<T>(path) : undefined
  const [data, setData] = useState<T | null>(cached ?? null)
  const [error, setError] = useState("")
  const [notFound, setNotFound] = useState(false)
  const [loading, setLoading] = useState(Boolean(path) && !cached)
  const [nonce, setNonce] = useState(0)

  const reload = useCallback(() => {
    if (path) clearCache(path)
    setNonce((value) => value + 1)
  }, [path])

  useEffect(() => {
    if (!path) return
    let active = true
    const stored = !auth ? peek<T>(path) : undefined
    if (stored) setData(stored)
    setLoading(!stored)
    setError("")
    setNotFound(false)
    const request = auth ? api<T>(path, {}, true) : apiGet<T>(path, nonce > 0)
    request
      .then((result) => {
        if (!active) return
        setData(result)
        setLoading(false)
      })
      .catch((caught: unknown) => {
        if (!active) return
        if (isApiError(caught) && caught.status === 404) {
          setNotFound(true)
          setError(ignoreNotFound ? "" : caught.message)
        } else {
          setError(caught instanceof Error ? caught.message : "Unable to load")
        }
        setLoading(false)
      })
    return () => {
      active = false
    }
  }, [path, nonce, auth, ignoreNotFound])

  return { data, error, loading, notFound, reload }
}
