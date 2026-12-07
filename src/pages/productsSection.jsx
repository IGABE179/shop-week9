import { useEffect, useState } from "react"
import { getErrorMessage } from "../api/client"
import { deleteProduct } from "../api/products"
import AddProductForm from "../components/addProductForm"
import ProductCard from "../components/productCard"
import Spinner from "../components/spinner"
import Toast from "../components/toast"
import { useProducts } from "../hooks/useProducts"

const LIMIT = 12

function ProductsSection({ categories, category, onCategoryChange, page, onPageChange, onOpenProduct }) {
  const { status, data, error, refetch, setProducts } = useProducts({ category, limit: LIMIT, skip: (page - 1) * LIMIT })
  const [toast, setToast] = useState(null)
  const totalPages = data ? Math.max(1, Math.ceil(data.total / LIMIT)) : 1

  // Hide the toast after 3 seconds
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3000)
    return () => clearTimeout(timer)
  }, [toast])

  // Strategy: update local state from the server response
  function handleCreated(created) {
    // DummyJSON gives every new product the same id, so add a unique key and mark it local
    const product = { ...created, clientKey: `local-${Date.now()}`, isLocal: true }
    setProducts((prev) => [product, ...prev])
    setToast({ type: "success", message: `"${created.title}" added` })
  }

  // Strategy: optimistic update with rollback on error
  async function handleDelete(product) {
    const previous = data.products
    const key = keyOf(product)
    setProducts((prev) => prev.filter((p) => keyOf(p) !== key))

    // Products added in this session don't exist on the server, so there is nothing to delete there
    if (product.isLocal) {
      setToast({ type: "success", message: `"${product.title}" removed` })
      return
    }

    try {
      await deleteProduct(product.id)
      setToast({ type: "success", message: `"${product.title}" deleted` })
    } catch (err) {
      setProducts(previous)
      setToast({ type: "error", message: `Couldn't delete. ${getErrorMessage(err)}` })
    }
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-slate-800">All products</h2>
        <select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm capitalize"
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c.replaceAll("-", " ")}</option>
          ))}
        </select>
      </div>

      <AddProductForm categories={categories} onCreated={handleCreated} />

      {status === "loading" && !data && <Spinner label="Loading products..." />}

      {status === "error" && (
        <div className="flex items-center gap-3 rounded-lg bg-rose-50 p-3 text-rose-700">
          <span>{error}</span>
          <button type="button" onClick={refetch} className="rounded border border-rose-300 px-2 py-1 text-sm">Try again</button>
        </div>
      )}

      {data && (
        <>
          <div className={`grid grid-cols-2 gap-4 md:grid-cols-4 ${status === "loading" ? "opacity-50" : ""}`}>
            {data.products.map((product) => (
              <ProductCard
                key={keyOf(product)}
                product={product}
                onOpen={product.isLocal ? undefined : onOpenProduct}
                onDelete={handleDelete}
              />
            ))}
          </div>
          {data.products.length === 0 && <p className="text-slate-500">No products to show.</p>}

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm disabled:opacity-40"
            >
              Previous
            </button>
            <span className="text-sm text-slate-600">Page {page} of {totalPages}</span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => onPageChange(page + 1)}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </>
      )}

      <Toast toast={toast} onClose={() => setToast(null)} />
    </section>
  )
}

function keyOf(product) {
  return product.clientKey ?? product.id
}

export default ProductsSection