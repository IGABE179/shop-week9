import EmptyState from "./emptyState"

function CartPanel({ items, onRemove, onBrowse }) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <section id="cart" aria-labelledby="cart-heading" className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 id="cart-heading" className="text-xl font-semibold text-slate-800">Your cart</h2>

      {/* First-use empty state: explain and offer the main action */}
      {items.length === 0 ? (
        <EmptyState
          icon="🛒"
          title="Your cart is empty"
          description="Products you add will appear here, so you can review them before checkout."
          action={
            <button type="button" onClick={onBrowse} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
              Browse products
            </button>
          }
        />
      ) : (
        <>
          <ul className="mt-4 divide-y divide-slate-100">
            {items.map((item) => (
              <li key={item.key} className="flex items-center justify-between gap-3 py-2 text-sm">
                <span className="flex-1 truncate text-slate-700">{item.title}</span>
                <span className="text-slate-500">× {item.quantity}</span>
                <span className="w-20 text-right font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                <button type="button" onClick={() => onRemove(item.key)} className="text-rose-600 hover:underline" aria-label={`Remove ${item.title} from cart`}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex justify-between border-t border-slate-200 pt-3 font-semibold">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </p>
        </>
      )}
    </section>
  )
}

export default CartPanel
