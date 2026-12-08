// Fixed heights (single-line title, category line always present) keep every
// card the same size, so ProductCardSkeleton can match it exactly.
function ProductCard({ product, onOpen, onDelete, onAddToCart, actionsDisabled = false }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {product.thumbnail ? (
        <img src={product.thumbnail} alt={product.title} className="h-40 w-full bg-slate-100 object-cover" loading="lazy" />
      ) : (
        <div className="flex h-40 items-center justify-center bg-indigo-50 text-sm text-indigo-400">No image</div>
      )}
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="truncate font-semibold text-slate-800" title={product.title}>{product.title}</h3>
        <p className="h-4 truncate text-xs uppercase tracking-wide text-slate-400">{product.category ?? ""}</p>
        <p className="mt-auto pt-2 text-lg font-bold text-indigo-600">${Number(product.price ?? 0).toFixed(2)}</p>
        {onAddToCart && (
          <button type="button" onClick={() => onAddToCart(product)} className="mt-2 h-[34px] rounded-lg bg-indigo-600 px-3 text-sm font-medium text-white hover:bg-indigo-700">
            Add to cart
          </button>
        )}
        {(onOpen || onDelete) && (
          <div className="mt-2 flex gap-2">
            {onOpen && (
              <button type="button" onClick={() => onOpen(product.id)} className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-50">
                Details
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                onClick={() => onDelete(product)}
                disabled={actionsDisabled}
                className="flex-1 rounded-lg border border-rose-600 bg-rose-600 px-3 py-1.5 text-sm text-white hover:bg-rose-700 disabled:opacity-50"
              >
                Delete
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default ProductCard
