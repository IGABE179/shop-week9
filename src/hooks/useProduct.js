import axios from "axios"
import { useEffect, useState } from "react"
import { getErrorMessage } from "../api/client"
import { fetchProduct } from "../api/products"

// Pass null as the id to skip fetching (the "enabled" pattern).
export function useProduct(id) {
  const [result, setResult] = useState({ id: null, status: "loading", data: null, error: null })

  useEffect(() => {
    if (id == null) return

    const controller = new AbortController()

    fetchProduct(id, { signal: controller.signal })
      .then((data) => setResult({ id, status: "success", data, error: null }))
      .catch((error) => {
        if (axios.isCancel(error)) return
        setResult({ id, status: "error", data: null, error: getErrorMessage(error) })
      })

    return () => controller.abort()
  }, [id])

  if (id == null) return { status: "idle", data: null, error: null }
  if (result.id !== id) return { status: "loading", data: null, error: null }
  return { status: result.status, data: result.data, error: result.error }
}