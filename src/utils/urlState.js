import { useEffect } from "react"

export function getSearchParam(name, fallback) {
  return new URLSearchParams(window.location.search).get(name) ?? fallback
}

// Keeps the given values in the query string so users can refresh, bookmark and share.
// Empty values (and page 1) are removed to keep the URL clean.
export function useSyncToUrl(params) {
  const serialized = JSON.stringify(params)

  useEffect(() => {
    const url = new URL(window.location.href)
    for (const [key, value] of Object.entries(JSON.parse(serialized))) {
      const isDefault = value === "" || value == null || (key === "page" && Number(value) === 1)
      if (isDefault) url.searchParams.delete(key)
      else url.searchParams.set(key, value)
    }
    window.history.replaceState(null, "", url)
  }, [serialized])
}
