# Reflection: limits of useEffect fetching I noticed

- **No caching.** Going from page 2 back to page 1 downloads page 1 again, even though I saw it a few seconds ago. Opening the same product's details twice also makes two requests.
- **Duplicate requests are easy to make.** The home section and the "All products" filter both need categories. To avoid fetching them twice I had to lift the request up to `Shop`, the closest common parent. A shared cache would handle this for me.
- **Mutations don't update other lists.** After adding a product, only the list I updated by hand shows it. The featured products on the home page don't know about it, and changing page or category refetches and the new product disappears. With a real API I would need to invalidate every list that holds products.
- **No background refresh.** If I leave the tab and come back, the data stays exactly as it was when it loaded.
- **No retry.** When a request fails the user has to press "Try again" themselves. There is no automatic retry with backoff.
- **Pagination needs extra work.** To keep page 1 visible (dimmed) while page 2 loads, I had to track which request the stored data belongs to instead of just clearing it.
- **A lot of repeated code.** Every hook repeats the same AbortController, `axios.isCancel` check and loading/error state. This is what React Query or SWR would remove.