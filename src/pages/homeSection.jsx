import ProductCard from "../components/productCard"
import Spinner from "../components/spinner"

// Parallel version: the data comes from useHomeData in App, which
// starts the categories and featured-products requests together.
function HomeSection({ home, onPickCategory }) {
  if (home.status === "loading") return <Spinner label="Loading home page..." />
  if (home.status === "error") return <p className="text-rose-600">{home.error}</p>

  return (
    <section className="space-y-6">
      <div>
        <h2 className="mb-3 text-xl font-semibold text-slate-800">Categories</h2>
        <div className="flex flex-wrap gap-2">
          {home.categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => onPickCategory(category)}
              className="rounded-full bg-indigo-50 px-3 py-1 text-sm capitalize text-indigo-700 hover:bg-indigo-100"
            >
              {category.replaceAll("-", " ")}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-3 text-xl font-semibold text-slate-800">Featured products</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {home.featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default HomeSection