import { useState } from "react"
import { ErrorBoundary } from "react-error-boundary"
import { useDelayedFlag } from "../hooks/useDelayedFlag"
import { useProduct } from "../hooks/useProduct"
import { logError } from "../utils/logError"
import { WidgetFallback } from "./errorFallbacks"
import ErrorState from "./errorState"
import ReviewsWidget from "./reviewsWidget"
import { ProductDetailsSkeleton } from "./skeletons"

function ProductDetails({ id, onClose }) {
  const { status, data, error, refetch } = useProduct(id)
  const showSkeleton = useDelayedFlag(status === "loading", 300)
  const [crashReviews, setCrashReviews] = useState(false)

  if (id == null) return null

  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-slate-900/50 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Product details"
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex justify-end">
          <button type="button" onClick={onClose} className="text-sm text-slate-500 hover:text-slate-800">Close</button>
        </div>

        {status === "loading" && <ProductDetailsSkeleton visible={showSkeleton} />}
        {status === "error" && <ErrorState title="We couldn't load this product" error={error} onRetry={refetch} />}
        {status === "success" && (
          <div className="space-y-3">
            <img src={data.thumbnail} alt={data.title} className="h-56 w-full rounded-lg bg-slate-100 object-cover" />
            <h2 className="truncate text-2xl font-bold text-slate-800">{data.title}</h2>
            <p className="line-clamp-3 text-slate-600">{data.description}</p>
            <div className="flex h-7 items-center justify-between">
              <span className="text-xl font-bold text-indigo-600">${data.price.toFixed(2)}</span>
              <span className="text-sm text-slate-500">Rating {data.rating} · {data.stock} in stock</span>
            </div>

            {/* If the reviews widget crashes, only this box shows an error. */}
            <ErrorBoundary
              FallbackComponent={WidgetFallback}
              onError={logError}
              onReset={() => setCrashReviews(false)}
              resetKeys={[crashReviews]}
            >
              <ReviewsWidget reviews={data.reviews} crash={crashReviews} />
            </ErrorBoundary>

            <label className="flex h-4 items-center gap-2 text-xs text-slate-500">
              <input type="checkbox" checked={crashReviews} onChange={(e) => setCrashReviews(e.target.checked)} />
              Crash the reviews widget (error boundary test)
            </label>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductDetails
