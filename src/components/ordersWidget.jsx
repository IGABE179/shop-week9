import axios from "axios"
import { useEffect, useState } from "react"
import { fetchOrders } from "../api/orders"
import { useDelayedFlag } from "../hooks/useDelayedFlag"
import EmptyState from "./emptyState"
import ErrorState from "./errorState"

function OrdersWidget() {
  const [reloadKey, setReloadKey] = useState(0)
  const [result, setResult] = useState({ key: -1, status: "loading", orders: [], error: null })
  const [delivered, setDelivered] = useState([])
  const status = result.key === reloadKey ? result.status : "loading"
  const showSkeleton = useDelayedFlag(status === "loading", 300)

  useEffect(() => {
    const controller = new AbortController()
    fetchOrders({ limit: 3, signal: controller.signal })
      .then((orders) => setResult({ key: reloadKey, status: "success", orders, error: null }))
      .catch((error) => {
        if (axios.isCancel(error)) return
        setResult({ key: reloadKey, status: "error", orders: [], error })
      })
    return () => controller.abort()
  }, [reloadKey])

  const pending = result.orders.filter((order) => !delivered.includes(order.id))

  return (
    <section aria-labelledby="orders-heading" className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 id="orders-heading" className="text-xl font-semibold text-slate-800">Your orders</h2>

      {status === "loading" && (
        <div aria-hidden="true" className={`mt-4 space-y-2 motion-safe:animate-pulse ${showSkeleton ? "" : "invisible"}`}>
          {[0, 1, 2].map((i) => <div key={i} className="h-[52px] rounded-lg bg-slate-200" />)}
        </div>
      )}

      {/* Error inside this widget only: the rest of the page still works */}
      {status === "error" && (
        <div className="mt-4">
          <ErrorState title="We couldn't load your orders" error={result.error} onRetry={() => setReloadKey((k) => k + 1)} />
        </div>
      )}

      {status === "success" && result.orders.length === 0 && (
        <EmptyState icon="📦" title="No orders yet" description="When you place an order, you can track it here." />
      )}

      {/* Cleared/done empty state: a positive message */}
      {status === "success" && result.orders.length > 0 && pending.length === 0 && (
        <EmptyState
          icon="🎉"
          title="All orders delivered"
          description="Nothing is on its way right now. Enjoy your shopping!"
        />
      )}

      {status === "success" && pending.length > 0 && (
        <ul className="mt-4 space-y-2">
          {pending.map((order) => (
            <li key={order.id} className="flex h-[52px] items-center justify-between gap-3 rounded-lg border border-slate-200 px-3 text-sm">
              <div className="min-w-0">
                <p className="font-medium text-slate-800">Order #{order.id}</p>
                <p className="truncate text-xs text-slate-500">{order.totalProducts} products · ${order.total.toFixed(2)} · On the way</p>
              </div>
              <button
                type="button"
                onClick={() => setDelivered((d) => [...d, order.id])}
                className="shrink-0 rounded-lg border border-emerald-600 px-3 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-50"
              >
                Mark delivered
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default OrdersWidget
