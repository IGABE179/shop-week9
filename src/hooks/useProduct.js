import axios from "axios"
import { useCallback, useEffect, useState } from "react"
import { fetchProduct } from "../api/products"

// Pass null as the id to skip fetching (the "enabled" pattern).
export function useProduct(id) {
  const [reloadKey, setReloadKey] = useState(0)
  const requestKey = `${id}|${reloadKey}`
  const [result, setResult] = useState({ key: null, status: "loading", data: null, error: null })

  useEffect(() => {
    if (id == null) return

    const controller = new AbortController()

    fetchProduct(id, { signal: controller.signal })
      .then((data) => setResult({ key: requestKey, status: "success", data, error: null }))
      .catch((error) => {
        if (axios.isCancel(error)) return
        setResult({ key: requestKey, status: "error", data: null, error })
      })

    return () => controller.abort()
  }, [id, requestKey])

  const refetch = useCallback(() => setReloadKey((k) => k + 1), [])

  if (id == null) return { status: "idle", data: null, error: null, refetch }
  if (result.key !== requestKey) return { status: "loading", data: null, error: null, refetch }
  return { status: result.status, data: result.data, error: result.error, refetch }
}
