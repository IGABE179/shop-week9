// A banner, not a blocking error: the page keeps showing what it already loaded.
function OfflineBanner() {
  return (
    <div role="status" className="sticky top-0 z-20 rounded-lg border border-slate-300 bg-slate-800 px-4 py-2 text-sm text-white shadow">
      <span aria-hidden="true">📡 </span>
      You're offline. Some information may be out of date, and adding or deleting products is paused until you reconnect.
    </div>
  )
}

export default OfflineBanner
