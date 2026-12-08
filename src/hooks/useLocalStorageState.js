import { useEffect, useState } from "react"

// useState that is also saved in localStorage, so it survives a reload.
// Storage can be unavailable (private mode, blocked), so every access is wrapped in try/catch.
export function useLocalStorageState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key)
      return saved != null ? JSON.parse(saved) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Ignore: the value still works for this visit
    }
  }, [key, value])

  return [value, setValue]
}
