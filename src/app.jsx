import { useState } from "react"
import { ErrorBoundary } from "react-error-boundary"
import CartPanel from "./components/cartPanel"
import { WidgetFallback } from "./components/errorFallbacks"
import OfflineBanner from "./components/offlineBanner"
import OrdersWidget from "./components/ordersWidget"
import ProductDetails from "./components/productDetails"
import { useDebouncedValue } from "./hooks/useDebouncedValue"
import { useHomeData } from "./hooks/useHomeData"
import { useLocalStorageState } from "./hooks/useLocalStorageState"
import { useOnlineStatus } from "./hooks/useOnlineStatus"
import HomeNested from "./pages/homeNested"
import HomeSection from "./pages/homeSection"
import ProductsSection from "./pages/productsSection"
import { logError } from "./utils/logError"
import { getSearchParam, useSyncToUrl } from "./utils/urlState"

const isNestedLayout = new URLSearchParams(window.location.search).get("layout") === "nested"

function App() {
  const isOnline = useOnlineStatus()

  return (
    <main className="mx-auto max-w-6xl space-y-10 p-6">
      {!isOnline && <OfflineBanner />}
      {isNestedLayout ? (
        <>
          <h1 className="text-3xl font-bold text-slate-800">Week 9 Shop</h1>
          <HomeNested />
        </>
      ) : (
        <Shop isOnline={isOnline} />
      )}
    </main>
  )
}

function Shop({ isOnline }) {
  // Categories are needed by HomeSection AND ProductsSection, so they are
  // fetched once here (closest common parent) and passed down.
  const home = useHomeData()
  // Initial values come from the URL (?q=...&category=...&page=...&id=...)
  const [searchText, setSearchText] = useState(() => getSearchParam("q", ""))
  const [category, setCategory] = useState(() => getSearchParam("category", ""))
  const [page, setPage] = useState(() => Math.max(1, Number(getSearchParam("page", 1)) || 1))
  const [openId, setOpenId] = useState(() => getSearchParam("id", null))
  // The cart is needed by the product cards and the cart panel, so it lives here.
  // It is saved on this device so it survives a reload.
  const [cart, setCart] = useLocalStorageState("week9-shop-cart", [])

  const q = useDebouncedValue(searchText.trim(), 400)
  useSyncToUrl({ q, category, page, id: openId })

  function changeCategory(next) {
    setCategory(next)
    setSearchText("")
    setPage(1)
  }

  function changeSearch(next) {
    setSearchText(next)
    setCategory("")
    setPage(1)
  }

  function clearFilters() {
    setSearchText("")
    setCategory("")
    setPage(1)
  }

  function addToCart(product) {
    const key = product.clientKey ?? product.id
    setCart((items) => {
      const existing = items.find((item) => item.key === key)
      if (existing) return items.map((item) => (item.key === key ? { ...item, quantity: item.quantity + 1 } : item))
      return [...items, { key, title: product.title, price: Number(product.price), quantity: 1 }]
    })
  }

  function removeFromCart(key) {
    setCart((items) => items.filter((item) => item.key !== key))
  }

  function browseProducts() {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })
    document.getElementById("search")?.focus({ preventScroll: true })
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <>
      <header className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-800">Week 9 Shop</h1>
        <a href="#cart" className="rounded-full bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-100">
          <span aria-hidden="true">🛒 </span>Cart ({cartCount})
        </a>
      </header>

      {/* One boundary per independent section: a crash in one doesn't take down the page */}
      <ErrorBoundary FallbackComponent={WidgetFallback} onError={logError}>
        <HomeSection home={home} onPickCategory={changeCategory} />
      </ErrorBoundary>

      <ErrorBoundary FallbackComponent={WidgetFallback} onError={logError}>
        <ProductsSection
          categories={home.categories.data ?? []}
          category={category}
          onCategoryChange={changeCategory}
          searchText={searchText}
          q={q}
          onSearchChange={changeSearch}
          onClearFilters={clearFilters}
          page={page}
          onPageChange={setPage}
          onOpenProduct={setOpenId}
          onAddToCart={addToCart}
          isOnline={isOnline}
        />
      </ErrorBoundary>

      <div className="grid gap-6 md:grid-cols-2">
        <ErrorBoundary FallbackComponent={WidgetFallback} onError={logError}>
          <CartPanel items={cart} onRemove={removeFromCart} onBrowse={browseProducts} />
        </ErrorBoundary>
        <ErrorBoundary FallbackComponent={WidgetFallback} onError={logError}>
          <OrdersWidget />
        </ErrorBoundary>
      </div>

      <ProductDetails key={openId ?? "closed"} id={openId} onClose={() => setOpenId(null)} />
    </>
  )
}

export default App
