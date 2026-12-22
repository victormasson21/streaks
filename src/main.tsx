import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { App } from "./app"
import { requestPersistentStorage } from "./storage"
import "@fontsource/inter/latin-200.css"
import "@fontsource/inter/latin-600.css"
import "@fontsource/mulish/latin-400.css"
import "@fontsource/mulish/latin-600.css"
import "@fontsource/roboto-mono/latin-400.css"
import "@fontsource/roboto-mono/latin-500.css"
import "./index.css"

const root = document.getElementById("root")
if (!root) {
  throw new Error("Missing #root element")
}

requestPersistentStorage()

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
