import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { ErrorBoundary } from "react-error-boundary"
import App from "./app.jsx"
import { AppFallback } from "./components/errorFallbacks.jsx"
import { logError } from "./utils/logError.js"
import "./index.css"

// App-level boundary: if anything crashes while rendering, show a recovery screen
// instead of a blank page.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary FallbackComponent={AppFallback} onError={logError}>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
