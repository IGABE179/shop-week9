# week9-shop: Mini-shop data layer

Week 9, Day 1 classwork (Advanced Frontend Web Development): fetching data in React with `useEffect`.
Built with Vite, React, Tailwind CSS and Axios, using the [DummyJSON](https://dummyjson.com/docs/products) products API.

## Run it

```bash
npm install
npm run dev
```

## Project structure

```
src/
  api/
    client.js          Axios instance with request/response interceptors + getErrorMessage
    products.js        fetchProducts, fetchProduct, fetchCategories, fetchProductsByCategory,
                       searchProducts, createProduct, deleteProduct (no React)
  hooks/
    useProducts.js     useProducts({ category, limit, skip }): refetches when inputs change
    useProduct.js      useProduct(id): pass null to skip (enabled pattern)
    useHomeData.js     categories + featured products in parallel with Promise.all
  utils/
    urlState.js        getSearchParam + useSyncToUrl (?category=, ?page=, ?id=)
  components/          ProductCard, ProductDetails, AddProductForm, Toast, Spinner
  pages/
    HomeSection.jsx    parallel home page (after)
    HomeNested.jsx     nested home page, waterfall demo (before)
    ProductsSection.jsx  list, filter, pagination, add + delete
```

## What each task covers

| Task | Where |
| --- | --- |
| Service layer | `src/api/client.js`, `src/api/products.js` |
| Hooks | `src/hooks/useProducts.js`, `src/hooks/useProduct.js` (AbortController) |
| Parallel loading | `src/hooks/useHomeData.js` (after) vs `src/pages/HomeNested.jsx` (before) |
| URL state | `src/utils/urlState.js`, used in `src/App.jsx` |
| Mutations | `AddProductForm.jsx` (POST in submit handler, new product added to the top), `ProductsSection.jsx` (optimistic delete + rollback) |
| Reflection | `NOTES.md` |

DummyJSON only simulates POST and DELETE, so nothing is really saved. Products added in the app are marked local and removed only from the screen when deleted.

## Network waterfall screenshots

How to take them: open DevTools → Network, filter by `dummyjson`, and reload.

- **Before (nested):** open `http://localhost:5173/?layout=nested`. The products request starts only after `category-list` finishes.
- **After (parallel):** open `http://localhost:5173/`. `category-list` and the featured products request start at the same time.

![Before: nested waterfall](screenshots/before-nested.png)
![After: parallel requests](screenshots/after-parallel.png)