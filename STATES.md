# States gallery: product grid

Week 9, Day 2 classwork. Every data view is a small state machine: the product grid uses one `status` value (`loading`, `success`, `error`) plus `isFetching`, instead of separate booleans that could contradict each other.

| # | State | Meaning | What the user sees |
| --- | --- | --- | --- |
| 1 | idle | nothing requested yet | search hint under the empty search box |
| 2 | loading | first load, no data yet | skeleton cards the same size as real cards |
| 3 | success | data ready | the products |
| 4 | refreshing | old data on screen, new data loading | old grid faded + "Updating…" badge |
| 5 | empty | success, but zero items | explanation + "Clear filters" |
| 6 | error | failed, nothing to show | plain-language message + "Try again" |
| 7 | stale-with-error | refresh failed, old data kept | old grid + non-blocking warning |

The grid itself is never idle, because it requests products as soon as it appears. The idle state belongs to the search box above it.

## 1. Idle (search box empty)

![Idle: search hint](screenshots/states/01-idle-search.png)

Reproduce: open the app and leave the search box empty.

## 2. Loading (first load)

![Loading: skeleton grid](screenshots/states/02-loading.png)

The skeleton appears only if loading takes longer than 300 ms (`useDelayedFlag`), so fast responses never flash a loader. Skeleton cards use the same heights as the real cards, so nothing jumps when data arrives.

Reproduce: open `http://localhost:5173/?simulate=slow`.

## 3. Success

![Success: product grid](screenshots/states/03-success.png)

The status line above the grid ("Showing 12 of 194 products.") is an `aria-live="polite"` region, so screen readers announce it.

## 4. Refreshing

![Refreshing: faded grid with Updating badge](screenshots/states/04-refreshing.png)

Changing the category keeps the old grid visible at 60% opacity with `aria-busy="true"` until the new products arrive.

Reproduce: open `http://localhost:5173/?simulate=slow`, wait for the products, then change the category.

## 5. Empty (no results)

![Empty: no products match](screenshots/states/05-empty-no-results.png)

Reproduce: search for a word that matches nothing, e.g. `unicorn`.

## 6. Error

![Error: ErrorState with retry](screenshots/states/06-error.png)

The message says what happened, whether my data is safe, and what I can do. It uses `role="alert"`.

Reproduce (any of these):
- `http://localhost:5173/?simulate=wrong-url` (a path that doesn't exist, 404)
- `http://localhost:5173/?simulate=500` (sends requests to https://httpstat.us/500)
- DevTools → Network → **Offline**, then reload

## 7. Stale-with-error

![Stale with error: old grid with warning](screenshots/states/07-stale-with-error.png)

Reproduce: load the page, set DevTools → Network → **Offline**, then change the category. The old products stay, with a warning and a "Try again" link.

## Other states in the app

| State | Screenshot |
| --- | --- |
| Product details skeleton | ![Details skeleton](screenshots/states/extra-details-skeleton.png) |
| Product details | ![Details](screenshots/states/extra-details.png) |
| Error boundary: Reviews widget crashed, rest of the page still works | ![Error boundary](screenshots/states/extra-error-boundary.png) |
| First-use empty state: empty cart | ![Empty cart](screenshots/states/extra-empty-cart.png) |
| Done empty state: all orders delivered | ![All orders delivered](screenshots/states/extra-all-orders-delivered.png) |
| Offline banner (not a blocking error; add/delete paused) | ![Offline banner](screenshots/states/extra-offline-banner.png) |

## Accessibility checks

- Status text uses `aria-live="polite"`: "Loading products…", "Updating products…", "Showing 12 of 194 products.", "No products match "unicorn"."
- Errors use `role="alert"`, so they are announced right away.
- The grid has `aria-busy` while refreshing.
- Skeleton blocks are `aria-hidden`, with one `sr-only` "Loading products…" text.
- Animations use `motion-safe:`, so they stop for users who turn on reduced motion.
- Nothing relies on colour alone: errors have an icon and text.
