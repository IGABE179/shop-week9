import axios from "axios"

export const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 8000,
  headers: { "Content-Type": "application/json" },
})

// Request interceptor: remember when each request started
api.interceptors.request.use(async (config) => {
  config.metadata = { startedAt: Date.now() }

  // Dev-only helpers for testing error and loading states:
  //   ?simulate=500        -> every request goes to https://httpstat.us/500
  //   ?simulate=wrong-url  -> every request goes to a path that doesn't exist (404)
  //   ?simulate=slow       -> every request waits 2 seconds first
  if (import.meta.env.DEV) {
    const simulate = new URLSearchParams(window.location.search).get("simulate")
    if (simulate === "500") {
      config.baseURL = "https://httpstat.us"
      config.url = "/500"
      config.params = undefined
    }
    if (simulate === "wrong-url") config.url = `/wrong-url${config.url}`
    if (simulate === "slow") await new Promise((resolve) => setTimeout(resolve, 2000))
  }

  return config
})

// Response interceptor: log timing in dev and attach a friendly message to errors
api.interceptors.response.use(
  (response) => {
    if (import.meta.env.DEV) {
      const ms = Date.now() - response.config.metadata.startedAt
      console.info(`[api] ${response.config.method.toUpperCase()} ${response.config.url} ${response.status} (${ms} ms)`)
    }
    return response
  },
  (error) => {
    if (axios.isCancel(error)) return Promise.reject(error)
    error.userMessage = getErrorMessage(error)
    return Promise.reject(error)
  },
)

// Plain-language messages: what happened, is my data safe, what can I do.
export function getErrorMessage(error) {
  if (!error) return "Something went wrong. Please try again."
  if (typeof error === "string") return error
  if (error.userMessage) return error.userMessage
  if (error.code === "ECONNABORTED") return "The server took too long to respond. Please try again in a moment."
  if (error.response) {
    const { status, data } = error.response
    if (status === 404) return "We couldn't find what you asked for. It may have been moved or removed."
    if (status >= 500) return "Our server had a problem, so we couldn't load this. Nothing you saved is lost. Please try again."
    return data?.message ?? `The request couldn't be completed (error ${status}).`
  }
  if (error.request) {
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      return "You seem to be offline. Check your internet connection, then try again."
    }
    return "We couldn't reach the server. Check your connection and try again."
  }
  return error.message ?? "Something went wrong. Please try again."
}
