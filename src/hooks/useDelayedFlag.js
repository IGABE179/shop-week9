import { useEffect, useState } from "react"

// Turns true only after `flag` has stayed true for `delay` ms.
// Fast responses finish before the delay, so the loader never flashes.
export function useDelayedFlag(flag, delay = 300) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!flag) return
    const id = setTimeout(() => setReady(true), delay)
    return () => {
      clearTimeout(id)
      setReady(false)
    }
  }, [flag, delay])

  return flag && ready
}
