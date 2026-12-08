import axios from "axios"
import { useCallback, useEffect, useState } from "react"
import { getErrorMessage } from "../api/client"
import { fetchProducts, fetchProductsByCategory, searchProducts } from "../api/products"

// Fetches when the inputs change: q (search), category, limit and skip are the effect's deps.
// Returns ONE status ("loading" | "success" | "error") plus isFetching, instead of
// separate booleans that could contradict each other.
//   status "loading"            -> first load, no data yet
//   status "success" + isFetching -> refreshing (old data still on screen)
//   status "error" + data        -> stale-with-error (refresh failed, old data kept)
export function useProducts({ q = "", category = "", limit = 12, skip = 0 } = {}) {
  const [reloadKey, setReloadKey] = useState(0)
  const requestKey = `${q}|${category}|${limit}|${skip}|${reloadKey}`
  const [result, setResult] = useState({ key: null, status: "loading", data: null, error: null })

  useEffect(() => {
    const controller = new AbortController()

    const options = { limit, skip, signal: controller.signal }
    const request = q
      ? searchProducts(q, options)
      : category
        ? fetchProductsByCategory(category, options)
        : fetchProducts(options)

    request
      .then((data) => setResult({ key: requestKey, status: "success", data, error: null }))
      .catch((error) => {
        if (axios.isCancel(error)) return
        // Keep the old data so the UI can show it with a warning
        setResult((r) => ({ ...r, key: requestKey, status: "error", error }))
      })

    return () => controller.abort()
  }, [q, category, limit, skip, requestKey])

  const refetch = useCallback(() => setReloadKey((k) => k + 1), [])

  // Lets the page update the list after a mutation without refetching
  const setProducts = useCallback((updater) => {
    setResult((r) => {
      if (!r.data) return r
      const products = typeof updater === "function" ? updater(r.data.products) : updater
      return { ...r, data: { ...r.data, products } }
    })
  }, [])

  const isFetching = result.key !== requestKey
  const status = !result.data && (isFetching || result.status === "loading") ? "loading" : result.status

  return {
    status,
    data: result.data,
    error: status === "error" ? result.error : null,
    errorMessage: status === "error" ? getErrorMessage(result.error) : null,
    isFetching,
    refetch,
    setProducts,
  }
}
