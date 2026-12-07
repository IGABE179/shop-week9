function ProductCard({ product, onOpen, onDelete }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {product.thumbnail ? (
        <img src={product.thumbnail} alt={product.title} className="h-40 w-full bg-slate-100 object-cover" loading="lazy" />
      ) : (
        <div className="flex h-40 items-center justify-center bg-indigo-50 text-sm text-indigo-400">No image</div>
      )}
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="font-semibold text-slate-800">{product.title}</h3>
        {product.category && <p className="text-xs uppercase tracking-wide text-slate-400">{product.category}</p>}
        <p className="mt-auto pt-2 text-lg font-bold text-indigo-600">${Number(product.price ?? 0).toFixed(2)}</p>
        {(onOpen || onDelete) && (
          <div className="mt-2 flex gap-2">
            {onOpen && (
              <button type="button" onClick={() => onOpen(product.id)} className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-50">
                Details
              </button>
            )}
            {onDelete && (
              <button type="button" onClick={() => onDelete(product)} className="flex-1 rounded-lg bg-rose-600 px-3 py-1.5 text-sm text-white hover:bg-rose-700">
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