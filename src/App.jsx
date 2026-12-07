import { useState } from "react"
import ProductDetails from "./components/ProductDetails"
import { useHomeData } from "./hooks/useHomeData"
import HomeNested from "./pages/HomeNested"
import HomeSection from "./pages/HomeSection"
import ProductsSection from "./pages/ProductsSection"
import { getSearchParam, useSyncToUrl } from "./utils/urlState"

const isNestedLayout = new URLSearchParams(window.location.search).get("layout") === "nested"

function App() {
  return (
    <main className="mx-auto max-w-6xl space-y-10 p-6">
      <h1 className="text-3xl font-bold text-slate-800">Week 9 Shop</h1>
      {isNestedLayout ? <HomeNested /> : <Shop />}
    </main>
  )
}

function Shop() {
  // Categories are needed by HomeSection AND ProductsSection, so they are
  // fetched once here (closest common parent) and passed down.
  const home = useHomeData()
  // Initial values come from the URL (?category=...&page=...&id=...)
  const [category, setCategory] = useState(() => getSearchParam("category", ""))
  const [page, setPage] = useState(() => Math.max(1, Number(getSearchParam("page", 1)) || 1))
  const [openId, setOpenId] = useState(() => getSearchParam("id", null))

  useSyncToUrl({ category, page, id: openId })

  function changeCategory(next) {
    setCategory(next)
    setPage(1)
  }

  return (
    <>
      <HomeSection home={home} onPickCategory={changeCategory} />
      <ProductsSection
        categories={home.categories}
        category={category}
        onCategoryChange={changeCategory}
        page={page}
        onPageChange={setPage}
        onOpenProduct={setOpenId}
      />
      <ProductDetails id={openId} onClose={() => setOpenId(null)} />
    </>
  )
}

export default App