import axios from "axios"

export const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 8000,
  headers: { "Content-Type": "application/json" },
})

// Request interceptor: remember when each request started
api.interceptors.request.use((config) => {
  config.metadata = { startedAt: Date.now() }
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

export function getErrorMessage(error) {
  if (error?.userMessage) return error.userMessage
  if (error?.code === "ECONNABORTED") return "The server took too long to respond."
  if (error?.response) {
    const { status, data } = error.response
    if (status === 404) return "We couldn't find that."
    if (status >= 500) return "The server had a problem. Please try again."
    return data?.message ?? `Request failed (${status}).`
  }
  if (error?.request) return "Network error. Check your connection."
  return error?.message ?? "Something went wrong."
}