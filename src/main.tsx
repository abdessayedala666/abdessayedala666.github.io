// Global styles first: component stylesheets (imported by App) build on them.
import './styles/index.css'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App, type PageId } from './App'
// Motion last, so its reveal states win over component defaults.
import './styles/motion.css'

const root = document.getElementById('root')!

/** Prerendered pages carry their id; in dev we infer it from the URL. */
function currentPage(): PageId {
  const fromHtml = root.dataset.page as PageId | undefined
  if (fromHtml) return fromHtml
  const path = location.pathname.slice(import.meta.env.BASE_URL.length - 1)
  if (path.startsWith('/en')) return 'home-en'
  if (path.startsWith('/404')) return '404'
  return 'home-fr'
}

const app = (
  <StrictMode>
    <App page={currentPage()} />
  </StrictMode>
)

if (root.firstElementChild) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
