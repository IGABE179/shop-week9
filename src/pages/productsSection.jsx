import { useEffect, useState } from "react"
import { getErrorMessage } from "../api/client"
import { deleteProduct } from "../api/products"
import AddProductForm from "../components/addProductForm"
import EmptyState from "../components/emptyState"
import ErrorState from "../components/errorState"
import InlineWarning from "../components/inlineWarning"
import ProductCard from "../components/productCard"
import RefreshingBadge from "../components/refreshingBadge"
import { ProductGridSkeleton } from "../components/skeletons"
import Toast from "../components/toast"
import { useDelayedFlag } from "../hooks/useDelayedFlag"
import { useProducts } from "../hooks/useProducts"

const LIMIT = 12

function ProductsSection({
  categories,
  category,
  onCategoryChange,
  searchText,
  q,
  onSearchChange,
  onClearFilters,
  page,
  onPageChange,
  onOpenProduct,
  onAddToCart,
  isOnline,
}) {
  const { status, data, error, errorMessage, isFetching, refetch, setProducts } = useProducts({
    q,
    category,
    limit: LIMIT,
    skip: (page - 1) * LIMIT,
  })
  const [toast, setToast] = useState(null)
  const totalPages = data ? Math.max(1, Math.ceil(data.total / LIMIT)) : 1
  const isEmpty = data != null && data.products.length === 0

  // Loaders appear only if the wait is longer than 300 ms (no flash on fast networks)
  const showSkeleton = useDelayedFlag(status === "loading", 300)
  const showRefreshing = useDelayedFlag(isFetching && data != null, 300)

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

  function handleAddToCart(product) {
    onAddToCart(product)
    setToast({ type: "success", message: `"${product.title}" added to your cart` })
  }

  // Text for screen readers (and sighted users): announced politely when it changes
  let statusMessage = ""
  if (status === "loading") statusMessage = "Loading products…"
  else if (isFetching) statusMessage = "Updating products…"
  else if (status === "error" && !data) statusMessage = "Couldn't load products."
  else if (status === "error") statusMessage = "Couldn't refresh products. Showing earlier results."
  else if (isEmpty) statusMessage = q ? `No products match "${q}".` : "No products in this category."
  else if (data) statusMessage = `Showing ${data.products.length} of ${data.total} products${q ? ` for "${q}"` : ""}.`

  return (
    <section id="products" className="scroll-mt-16 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-slate-800">All products</h2>
        <select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          aria-label="Filter by category"
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm capitalize"
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c.replaceAll("-", " ")}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="search" className="sr-only">Search products</label>
        <input
          id="search"
          type="search"
          value={searchText}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search products"
          aria-describedby="search-hint"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        {/* idle state of the search box: nothing typed yet, so show a hint */}
        <p id="search-hint" className="mt-1 h-5 text-sm text-slate-500">
          {searchText === "" ? "Search by product name, for example phone, mascara or chair." : ""}
        </p>
      </div>

      <AddProductForm categories={categories} onCreated={handleCreated} disabled={!isOnline} />

      <p aria-live="polite" className="h-5 text-sm text-slate-500">{statusMessage}</p>

      {/* loading: first load, no data yet */}
      {status === "loading" && <ProductGridSkeleton count={LIMIT} withActions visible={showSkeleton} />}

      {/* error: failed and nothing to show */}
      {status === "error" && !data && (
        <ErrorState title="We couldn't load products" error={error} onRetry={refetch} />
      )}

      {data && (
        <>
          {/* stale-with-error: refresh failed, keep the old data with a warning */}
          {status === "error" && !isFetching && (
            <InlineWarning onRetry={refetch}>Couldn't refresh. Showing the products you already had. {errorMessage}</InlineWarning>
          )}

          {/* empty: success, but zero items */}
          {isEmpty && !isFetching && (
            <EmptyState
              icon="🔍"
              title={q ? `No products match "${q}"` : "No products in this category"}
              description={q ? "Try a different spelling or a shorter word." : "Try another category."}
              action={
                <button type="button" onClick={onClearFilters} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50">
                  Clear filters
                </button>
              }
            />
          )}

          {/* success / refreshing: keep the old grid visible, faded, until new data arrives */}
          {(!isEmpty || isFetching) && (
            <div className="relative min-h-24">
              {showRefreshing && <RefreshingBadge />}
              <div aria-busy={isFetching} className={`grid grid-cols-2 gap-4 transition-opacity md:grid-cols-4 ${isFetching ? "opacity-60" : ""}`}>
                {data.products.map((product) => (
                  <ProductCard
                    key={keyOf(product)}
                    product={product}
                    onOpen={product.isLocal ? undefined : onOpenProduct}
                    onDelete={handleDelete}
                    onAddToCart={handleAddToCart}
                    actionsDisabled={!isOnline}
                  />
                ))}
              </div>
            </div>
          )}

          {!isEmpty && (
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
          )}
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
