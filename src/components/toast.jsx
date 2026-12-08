function Toast({ toast, onClose }) {
  if (!toast) return null

  const colors = toast.type === "error" ? "bg-rose-600" : "bg-emerald-600"

  return (
    <div className={`fixed bottom-4 right-4 z-20 flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-white shadow-lg ${colors}`} role="alert">
      <span>{toast.message}</span>
      <button type="button" onClick={onClose} className="font-bold">×</button>
    </div>
  )
}

export default Toast
