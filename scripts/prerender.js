// Runs after `vite build`. Writes real HTML for every page, so case studies open
// directly and survive a refresh on GitHub Pages, and adds sitemap.xml.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = resolve('dist')
const ssr = resolve('dist-ssr')
const { routes, render } = await import(pathToFileURL(resolve(ssr, 'entry-server.js')))
const template = await readFile(resolve(dist, 'index.html'), 'utf8')
const manifest = JSON.parse(await readFile(resolve(dist, '.vite/manifest.json'), 'utf8'))
const base = '/KrishTaliyan-Portfolio/'

// The CSS is small, so put it in the page: the first paint then needs only the HTML.
const cssLink = template.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/)
const css = await readFile(resolve(dist, cssLink[1].replace(base, '')), 'utf8')

for (const route of routes) {
  const { html, src } = render(route)
  const chunk = manifest[src]
  const files = [chunk.file, ...(chunk.imports ?? []).map((k) => manifest[k].file)]
  const preload = [...new Set(files)].map((f) => `<link rel="modulepreload" fetchpriority="low" crossorigin href="${base}${f}">`)
  const page = template
    .replace(/<!--head-->[\s\S]*?<!--\/head-->/, () => [route.head, ...preload].join('\n    '))
    .replace(cssLink[0], () => `<style>${css}</style>`)
    .replace('<!--app-->', () => html)
  const file = resolve(dist, route.file)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, page)
  console.log(`prerendered ${route.file} (${(page.length / 1024).toFixed(1)} kB)`)
}

const today = new Date().toISOString().slice(0, 10)
const urls = routes.filter((r) => r.page !== 'missing').map((r) => `  <url><loc>${r.url}</loc><lastmod>${today}</lastmod></url>`)
await writeFile(
  resolve(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
)
await rm(ssr, { recursive: true })
await rm(resolve(dist, '.vite'), { recursive: true })
