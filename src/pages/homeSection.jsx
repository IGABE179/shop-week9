import ErrorState from "../components/errorState"
import ProductCard from "../components/productCard"
import { CategoryChipsSkeleton, ProductGridSkeleton } from "../components/skeletons"
import { useDelayedFlag } from "../hooks/useDelayedFlag"

// Parallel version: the data comes from useHomeData in App, which starts the
// categories and featured-products requests together. Each widget handles its own
// error, so if one fails the other still shows (error inside that widget only).
function HomeSection({ home, onPickCategory }) {
  const { categories, featured, retry } = home
  const showChipsSkeleton = useDelayedFlag(categories.status === "loading", 300)
  const showFeaturedSkeleton = useDelayedFlag(featured.status === "loading", 300)

  return (
    <section className="space-y-6">
      <div>
        <h2 className="mb-3 text-xl font-semibold text-slate-800">Categories</h2>
        {categories.status === "loading" && <CategoryChipsSkeleton visible={showChipsSkeleton} />}
        {categories.status === "error" && (
          <ErrorState title="We couldn't load categories" error={categories.error} onRetry={retry} />
        )}
        {categories.status === "success" && (
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.data.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => onPickCategory(category)}
                className="h-7 shrink-0 whitespace-nowrap rounded-full bg-indigo-50 px-3 text-sm capitalize text-indigo-700 hover:bg-indigo-100"
              >
                {category.replaceAll("-", " ")}
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 className="mb-3 text-xl font-semibold text-slate-800">Featured products</h2>
        {featured.status === "loading" && (
          <ProductGridSkeleton count={8} visible={showFeaturedSkeleton} label="Loading featured products" />
        )}
        {featured.status === "error" && (
          <ErrorState title="We couldn't load featured products" error={featured.error} onRetry={retry} />
        )}
        {featured.status === "success" && (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {featured.data.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default HomeSection
