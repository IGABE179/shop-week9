import axios from "axios"
import { useCallback, useEffect, useState } from "react"
import { fetchCategories, fetchProducts } from "../api/products"

const loading = { status: "loading", data: null, error: null }

function toState(result) {
  return result.status === "fulfilled"
    ? { status: "success", data: result.value, error: null }
    : { status: "error", data: null, error: result.reason }
}

// Categories and featured products don't depend on each other, so both requests
// start at the same time (no waterfall). Promise.allSettled means one failing
// doesn't blank the other: each widget gets its own status (partial failure).
export function useHomeData() {
  const [state, setState] = useState({ categories: loading, featured: loading })
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    Promise.allSettled([
      fetchProducts({ limit: 8, signal: controller.signal }),
      fetchCategories({ signal: controller.signal }),
    ]).then(([productsResult, categoriesResult]) => {
      if (controller.signal.aborted || [productsResult, categoriesResult].some((r) => r.status === "rejected" && axios.isCancel(r.reason))) return
      const featured = toState(productsResult)
      setState({
        categories: toState(categoriesResult),
        featured: { ...featured, data: featured.data?.products ?? null },
      })
    })

    return () => controller.abort()
  }, [reloadKey])

  const retry = useCallback(() => {
    setState({ categories: loading, featured: loading })
    setReloadKey((k) => k + 1)
  }, [])

  return { ...state, retry }
}
