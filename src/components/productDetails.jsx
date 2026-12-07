import { useProduct } from "../hooks/useProduct"
import Spinner from "./spinner"

function ProductDetails({ id, onClose }) {
  const { status, data, error } = useProduct(id)

  if (id == null) return null

  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-slate-900/50 p-4" onClick={onClose}>
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex justify-end">
          <button type="button" onClick={onClose} className="text-sm text-slate-500 hover:text-slate-800">Close</button>
        </div>

        {status === "loading" && <Spinner label="Loading product..." />}
        {status === "error" && <p className="text-rose-600">{error}</p>}
        {status === "success" && (
          <div className="space-y-3">
            <img src={data.thumbnail} alt={data.title} className="h-56 w-full rounded-lg bg-slate-100 object-cover" />
            <h2 className="text-2xl font-bold text-slate-800">{data.title}</h2>
            <p className="text-slate-600">{data.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-indigo-600">${data.price.toFixed(2)}</span>
              <span className="text-sm text-slate-500">Rating {data.rating} · {data.stock} in stock</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductDetails