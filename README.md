# shop-week9: Mini-shop

Week 9 classwork (Advanced Frontend Web Development).

- **Day 1:** Mini-shop data layer, fetching data in React with `useEffect`
- **Day 2:** States gallery, loading, error and empty state patterns (see [STATES.md](STATES.md))

Built with Vite, React, Tailwind CSS and Axios, using the [DummyJSON](https://dummyjson.com/docs/products) products API.

## Run it

```bash
npm install
npm run dev
```

## Project structure

```
src/
  app.jsx              main layout: home, products, cart, orders, product details
  main.jsx             entry point with the app-level error boundary
  api/
    client.js          Axios instance with interceptors + getErrorMessage
    products.js        fetchProducts, fetchProduct, fetchCategories, fetchProductsByCategory,
                       searchProducts, createProduct, deleteProduct (no React)
    orders.js          fetchOrders (DummyJSON carts)
  hooks/
    useProducts.js     useProducts({ q, category, limit, skip }): one status + isFetching
    useProduct.js      useProduct(id): pass null to skip (enabled pattern)
    useHomeData.js     categories + featured products in parallel with Promise.allSettled
    useDelayedFlag.js, useDebouncedValue.js, useOnlineStatus.js, useLocalStorageState.js
  utils/
    urlState.js        getSearchParam + useSyncToUrl (?q=, ?category=, ?page=, ?id=)
    logError.js        logs errors caught by error boundaries
  components/          productCard, skeletons, productDetails, reviewsWidget, errorState,
                       inlineWarning, errorFallbacks, emptyState, cartPanel, ordersWidget,
                       offlineBanner, refreshingBadge, addProductForm, toast, spinner
  pages/
    homeSection.jsx    parallel home page (after)
    homeNested.jsx     nested home page, waterfall demo (before)
    productsSection.jsx  search, filter, pagination, add + delete, all grid states
```

## Day 1: what each task covers

| Task | Where |
| --- | --- |
| Service layer | `src/api/client.js`, `src/api/products.js` |
| Hooks | `src/hooks/useProducts.js`, `src/hooks/useProduct.js` (AbortController) |
| Parallel loading | `src/hooks/useHomeData.js` (after) vs `src/pages/homeNested.jsx` (before) |
| URL state | `src/utils/urlState.js`, used in `src/app.jsx` |
| Mutations | `addProductForm.jsx` (POST in submit handler, new product added to the top), `productsSection.jsx` (optimistic delete + rollback) |
| Reflection | `NOTES.md` |

DummyJSON only simulates POST and DELETE, so nothing is really saved. Products added in the app are marked local and removed only from the screen when deleted.

## Network waterfall screenshots

How to take them: open DevTools → Network, filter by `dummyjson`, and reload.

- **Before (nested):** open `http://localhost:5173/?layout=nested`. The products request starts only after `category-list` finishes.
- **After (parallel):** open `http://localhost:5173/`. `category-list` and the featured products request start at the same time.

![Before: nested waterfall](screenshots/before-nested.png)
![After: parallel requests](screenshots/after-parallel.png)

## Day 2: what each task covers

| Task | Where |
| --- | --- |
| Skeletons | `src/components/skeletons.jsx`: ProductCardSkeleton, ProductGridSkeleton, ProductDetailsSkeleton |
| Delayed spinner | `src/hooks/useDelayedFlag.js`, used for skeletons and the "Updating…" badge |
| Refreshing state | `src/hooks/useProducts.js` (one `status` + `isFetching`), `src/pages/productsSection.jsx`, `src/components/refreshingBadge.jsx` |
| Error states | `src/components/errorState.jsx`, `src/components/inlineWarning.jsx`, friendly messages in `getErrorMessage`, per-widget errors with `Promise.allSettled` |
| Error boundary | `src/main.jsx` (app level), `src/app.jsx` (one per section), `src/components/reviewsWidget.jsx` + the crash checkbox in `productDetails.jsx` |
| Empty states | `src/components/emptyState.jsx`: empty cart (`cartPanel.jsx`), no search results (`productsSection.jsx`), all orders delivered (`ordersWidget.jsx`) |
| Accessibility | `aria-live` status line, `role="alert"` errors, `aria-busy` grid, `aria-hidden` skeletons, `motion-safe:` animations |
| Offline | `src/hooks/useOnlineStatus.js`, `src/components/offlineBanner.jsx` |
| Screenshots | [STATES.md](STATES.md) |

### Testing helpers (dev only)

- `?simulate=500`: every request goes to https://httpstat.us/500
- `?simulate=wrong-url`: every request goes to a path that doesn't exist (404)
- `?simulate=slow`: every request waits 2 seconds
