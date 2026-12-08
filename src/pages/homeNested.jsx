import axios from "axios"
import { useEffect, useState } from "react"
import { fetchCategories, fetchProducts } from "../api/products"
import ProductCard from "../components/productCard"
import Spinner from "../components/spinner"

// "BEFORE" version, kept only for the Network waterfall screenshot.
// Open the app with ?layout=nested. FeaturedNested is hidden behind
// the categories spinner, so its request can't start until the first finishes.
function HomeNested() {
  const [categories, setCategories] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    fetchCategories({ signal: controller.signal })
      .then(setCategories)
      .catch((e) => { if (!axios.isCancel(e)) setCategories([]) })
    return () => controller.abort()
  }, [])

  if (!categories) return <Spinner label="Loading categories (request 1)..." />

  return (
    <section className="space-y-6">
      <div className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
        Nested layout (waterfall demo). Remove <code>?layout=nested</code> from the URL to see the parallel version.
      </div>
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <span key={c} className="rounded-full bg-indigo-50 px-3 py-1 text-sm capitalize text-indigo-700">{c.replaceAll("-", " ")}</span>
        ))}
      </div>
      <FeaturedNested />
    </section>
  )
}

function FeaturedNested() {
  const [products, setProducts] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    fetchProducts({ limit: 8, signal: controller.signal })
      .then((res) => setProducts(res.products))
      .catch((e) => { if (!axios.isCancel(e)) setProducts([]) })
    return () => controller.abort()
  }, [])

  if (!products) return <Spinner label="Loading featured products (request 2)..." />

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  )
}

export default HomeNested
