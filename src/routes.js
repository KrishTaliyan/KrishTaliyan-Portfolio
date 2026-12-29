import { featured } from './data'

const base = import.meta.env.BASE_URL

export const homePath = base
export const casePath = (slug) => `${base}work/${slug}/`
/** Link to a home page section from any page. */
export const sectionHref = (id, onHome) => (onHome ? `#${id}` : `${base}#${id}`)

/** URL path → { page, slug }. Unknown paths get the "not found" page. */
export function matchRoute(pathname) {
  const path = pathname.replace(base, '/').replace(/index\.html$/, '').replace(/^\/+|\/+$/g, '')
  if (path === '') return { page: 'home' }
  const slug = path.match(/^work\/([^/]+)$/)?.[1]
  if (slug && featured.some((p) => p.slug === slug && p.caseStudy !== false)) return { page: 'case', slug }
  return { page: 'missing' }
}
