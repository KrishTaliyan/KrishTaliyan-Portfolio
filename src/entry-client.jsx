import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import { initSmoothScroll, scrollToId } from './lib/scroll'
import { matchRoute } from './routes'

// Each page is its own chunk, so a visitor only downloads the one they open.
const pages = {
  home: () => import('./pages/Home'),
  case: () => import('./pages/CaseStudy'),
  missing: () => import('./pages/NotFound'),
}

const route = matchRoute(window.location.pathname)
const { default: Page } = await pages[route.page]()
initSmoothScroll()

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <Page slug={route.slug} />
  </StrictMode>
)

// The build ships ready-made HTML. The dev server starts from an empty page.
if (root.firstElementChild) hydrateRoot(root, app)
else {
  createRoot(root).render(app)
  const id = decodeURIComponent(window.location.hash.slice(1))
  if (id) setTimeout(() => scrollToId(id, { immediate: true }), 100)
}
