import axios from "axios"
import { useCallback, useEffect, useState } from "react"
import { getErrorMessage } from "../api/client"
import { fetchProducts, fetchProductsByCategory } from "../api/products"

// Fetches when the inputs change: category, limit and skip are the effect's deps.
export function useProducts({ category = "", limit = 12, skip = 0 } = {}) {
  const [reloadKey, setReloadKey] = useState(0)
  const requestKey = `${category}|${limit}|${skip}|${reloadKey}`
  const [result, setResult] = useState({ key: null, status: "loading", data: null, error: null })

  useEffect(() => {
    const controller = new AbortController()

    const request = category
      ? fetchProductsByCategory(category, { limit, skip, signal: controller.signal })
      : fetchProducts({ limit, skip, signal: controller.signal })

    request
      .then((data) => setResult({ key: requestKey, status: "success", data, error: null }))
      .catch((error) => {
        if (axios.isCancel(error)) return
        setResult((r) => ({ ...r, key: requestKey, status: "error", error: getErrorMessage(error) }))
      })

    return () => controller.abort()
  }, [category, limit, skip, requestKey])

  const refetch = useCallback(() => setReloadKey((k) => k + 1), [])

  // Lets the page update the list after a mutation without refetching
  const setProducts = useCallback((updater) => {
    setResult((r) => {
      if (!r.data) return r
      const products = typeof updater === "function" ? updater(r.data.products) : updater
      return { ...r, data: { ...r.data, products } }
    })
  }, [])

  // While a new request is in flight, report "loading" but keep the previous data on screen
  const isCurrent = result.key === requestKey
  return {
    status: isCurrent ? result.status : "loading",
    data: result.data,
    error: isCurrent ? result.error : null,
    refetch,
    setProducts,
  }
}