// Small "still working" pill shown over old content while new data loads.
function RefreshingBadge() {
  return (
    <div className="absolute right-2 top-2 z-10 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-slate-600 shadow">
      <span className="h-3 w-3 rounded-full border-2 border-slate-300 border-t-indigo-600 motion-safe:animate-spin" aria-hidden="true" />
      Updating…
    </div>
  )
}

export default RefreshingBadge
