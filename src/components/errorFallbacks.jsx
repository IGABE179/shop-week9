// Fallback for the app-level boundary: last line of defence.
export function AppFallback() {
  return (
    <div role="alert" className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <div className="max-w-md rounded-xl border border-red-200 bg-white p-8 text-center shadow">
        <p className="text-4xl" aria-hidden="true">💥</p>
        <h1 className="mt-3 text-xl font-semibold text-slate-800">Something went wrong</h1>
        <p className="mt-2 text-slate-600">The page stopped working. Your cart is saved on this device. Reloading usually fixes it.</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Reload page
        </button>
      </div>
    </div>
  )
}

// Fallback for one section or widget: the rest of the page keeps working.
export function WidgetFallback({ resetErrorBoundary }) {
  return (
    <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900">
      <p className="font-medium">This section couldn't be displayed.</p>
      <p className="mt-1 text-red-800">The rest of the page still works.</p>
      <button type="button" onClick={resetErrorBoundary} className="mt-2 font-medium underline">
        Try again
      </button>
    </div>
  )
}
