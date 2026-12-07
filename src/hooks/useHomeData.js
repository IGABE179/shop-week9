import axios from "axios"
import { useEffect, useState } from "react"
import { getErrorMessage } from "../api/client"
import { fetchCategories, fetchProducts } from "../api/products"

// Categories and featured products don't depend on each other,
// so both requests start at the same time with Promise.all (no waterfall).
export function useHomeData() {
  const [state, setState] = useState({ status: "loading", categories: [], featured: [], error: null })

  useEffect(() => {
    const controller = new AbortController()

    Promise.all([
      fetchProducts({ limit: 8, signal: controller.signal }),
      fetchCategories({ signal: controller.signal }),
    ])
      .then(([productsRes, categories]) => {
        setState({ status: "success", categories, featured: productsRes.products, error: null })
      })
      .catch((error) => {
        if (axios.isCancel(error)) return
        setState((s) => ({ ...s, status: "error", error: getErrorMessage(error) }))
      })

    return () => controller.abort()
  }, [])

  return state
}