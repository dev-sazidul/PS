"use client"

import { useCallback, useEffect, useState } from "react"
import { useSeeds } from "@/lib/seed"
import { api, apiGet, clearCache, isApiError, peek } from "@/services/api"

type Options = {
  auth?: boolean
  ignoreNotFound?: boolean
}

export function useQuery<T>(path: string | null, options: Options = {}) {
  const auth = Boolean(options.auth)
  const ignoreNotFound = Boolean(options.ignoreNotFound)
  const seeds = useSeeds()
  const hasSeed = Boolean(path && seeds && Object.prototype.hasOwnProperty.call(seeds, path))
  const seeded = hasSeed && path && seeds ? seeds[path] : undefined
  const cached = path && !auth ? peek<T>(path) : undefined
  const [data, setData] = useState<T | null>(cached ?? null)
  const [error, setError] = useState("")
  const [notFound, setNotFound] = useState(false)
  const [loading, setLoading] = useState(Boolean(path) && !cached && !hasSeed)
  const [nonce, setNonce] = useState(0)
  const [reloadPath, setReloadPath] = useState<string | null>(null)
  const usingSeed = hasSeed && reloadPath !== path

  const reload = useCallback(() => {
    if (path) clearCache(path)
    setReloadPath(path)
    setNonce((value) => value + 1)
  }, [path])

  useEffect(() => {
    if (!path) return
    if (hasSeed && reloadPath !== path) return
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
  }, [path, nonce, auth, ignoreNotFound, hasSeed, reloadPath, seeded])

  const viewData = usingSeed ? (seeded == null ? null : (seeded as T)) : data
  const viewLoading = usingSeed ? false : loading
  const viewNotFound = usingSeed ? seeded == null : notFound
  const viewError = usingSeed ? (seeded == null && !ignoreNotFound ? "Not found" : "") : error

  return { data: viewData, error: viewError, loading: viewLoading, notFound: viewNotFound, reload }
}
