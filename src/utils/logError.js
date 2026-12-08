// Called by every ErrorBoundary when it catches a rendering crash.
export function logError(error, info) {
  console.error("[ErrorBoundary]", error, info?.componentStack)
}
