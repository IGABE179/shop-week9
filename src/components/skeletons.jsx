// Every skeleton copies the exact box sizes of the real component,
// so nothing jumps when the data arrives (no layout shift).

export function ProductCardSkeleton({ withActions = false }) {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm motion-safe:animate-pulse"
    >
      <div className="h-40 bg-slate-200" />
      <div className="flex flex-1 flex-col gap-1 p-4">
        <div className="flex h-6 items-center"><div className="h-4 w-3/4 rounded bg-slate-200" /></div>
        <div className="flex h-4 items-center"><div className="h-3 w-1/3 rounded bg-slate-200" /></div>
        <div className="mt-auto pt-2">
          <div className="flex h-7 items-center"><div className="h-5 w-1/4 rounded bg-slate-200" /></div>
        </div>
        {withActions && <div className="mt-2 h-[34px] rounded-lg bg-slate-200" />}
        {withActions && (
          <div className="mt-2 flex gap-2">
            <div className="h-[34px] flex-1 rounded-lg bg-slate-200" />
            <div className="h-[34px] flex-1 rounded-lg bg-slate-200" />
          </div>
        )}
      </div>
    </div>
  )
}

// `visible` is false during the first 300 ms: the space is reserved but nothing flashes.
export function ProductGridSkeleton({ count = 8, withActions = false, visible = true, label = "Loading products" }) {
  return (
    <div role="status" aria-label={label} className={`grid grid-cols-2 gap-4 md:grid-cols-4 ${visible ? "" : "invisible"}`}>
      {Array.from({ length: count }, (_, i) => (
        <ProductCardSkeleton key={i} withActions={withActions} />
      ))}
      <span className="sr-only">{label}…</span>
    </div>
  )
}

export function ProductDetailsSkeleton({ visible = true }) {
  return (
    <div role="status" aria-label="Loading product" className={visible ? "" : "invisible"}>
      <div aria-hidden="true" className="space-y-3 motion-safe:animate-pulse">
        <div className="h-56 w-full rounded-lg bg-slate-200" />
        <div className="flex h-8 items-center"><div className="h-6 w-2/3 rounded bg-slate-200" /></div>
        <div>
          <div className="flex h-6 items-center"><div className="h-4 w-full rounded bg-slate-200" /></div>
          <div className="flex h-6 items-center"><div className="h-4 w-full rounded bg-slate-200" /></div>
          <div className="flex h-6 items-center"><div className="h-4 w-1/2 rounded bg-slate-200" /></div>
        </div>
        <div className="flex h-7 items-center justify-between">
          <div className="h-6 w-20 rounded bg-slate-200" />
          <div className="h-4 w-32 rounded bg-slate-200" />
        </div>
        <div>
          <div className="flex h-5 items-center"><div className="h-3 w-16 rounded bg-slate-200" /></div>
          <div className="mt-1 space-y-1">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex h-5 items-center"><div className="h-3 w-4/5 rounded bg-slate-200" /></div>
            ))}
          </div>
        </div>
        <div className="flex h-4 items-center"><div className="h-3 w-56 rounded bg-slate-200" /></div>
      </div>
      <span className="sr-only">Loading product…</span>
    </div>
  )
}

export function CategoryChipsSkeleton({ count = 12, visible = true }) {
  return (
    <div aria-hidden="true" className={`flex gap-2 overflow-x-hidden pb-2 motion-safe:animate-pulse ${visible ? "" : "invisible"}`}>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="h-7 w-24 shrink-0 rounded-full bg-slate-200" />
      ))}
    </div>
  )
}
