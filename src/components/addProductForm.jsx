import { useState } from "react"
import { getErrorMessage } from "../api/client"
import { createProduct } from "../api/products"

const emptyForm = { title: "", price: "", category: "" }

// The POST happens in the submit handler (a user action), not in an effect.
function AddProductForm({ categories, onCreated, disabled = false }) {
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  function updateField(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.title.trim() || !form.price) {
      setError("Title and price are required.")
      return
    }

    setSaving(true)
    setError(null)
    try {
      const created = await createProduct({
        title: form.title.trim(),
        price: Number(form.price),
        category: form.category,
      })
      onCreated(created)
      setForm(emptyForm)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="font-semibold text-slate-800">Add product</h3>
      <div className="grid gap-3 md:grid-cols-4">
        <input
          name="title"
          value={form.title}
          onChange={updateField}
          placeholder="Product title"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm md:col-span-2"
        />
        <input
          name="price"
          type="number"
          min="0"
          step="0.01"
          value={form.price}
          onChange={updateField}
          placeholder="Price"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <select name="category" value={form.category} onChange={updateField} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm capitalize">
          <option value="">No category</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c.replaceAll("-", " ")}</option>
          ))}
        </select>
      </div>
      {error && <p className="text-sm text-rose-600">{error}</p>}
      <button type="submit" disabled={saving || disabled} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-60">
        {saving ? "Saving…" : "Add product"}
      </button>
    </form>
  )
}

export default AddProductForm
