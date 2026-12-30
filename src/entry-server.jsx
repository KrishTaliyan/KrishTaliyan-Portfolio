import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { caseStudies } from './caseStudies'
import { featured, profile, siteUrl } from './data'
import CaseStudy from './pages/CaseStudy'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

const pages = {
  home: { Page: Home, src: 'src/pages/Home.jsx' },
  case: { Page: CaseStudy, src: 'src/pages/CaseStudy.jsx' },
  missing: { Page: NotFound, src: 'src/pages/NotFound.jsx' },
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function head({ title, description, url, type = 'website', noindex, jsonLd }) {
  const image = `${siteUrl}og.jpg`
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:alt" content="NearBitez, a food ordering app built by Krish Taliyan, full stack developer, shown on a laptop screen and two phones" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    jsonLd && `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ')
}

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: siteUrl,
  image: `${siteUrl}media/profile-480.webp`,
  jobTitle: profile.role.split(' | '),
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Lovely Professional University' },
  address: { '@type': 'PostalAddress', addressLocality: 'Phagwara', addressRegion: 'Punjab', addressCountry: 'IN' },
  sameAs: [profile.github, profile.linkedin, profile.leetcode, profile.hackerrank],
}

/** Every page the build should write, with its output file and <head>. */
export const routes = [
  {
    file: 'index.html',
    page: 'home',
    url: siteUrl,
    head: head({
      title: `${profile.name} | ${profile.role}`,
      description:
        'See NearBitez, a food ordering app with live order tracking and its own dashboards for restaurants and admins. By Krish Taliyan, who works with React, Node.js and MongoDB.',
      url: siteUrl,
      jsonLd: person,
    }),
  },
  ...featured.filter((p) => p.caseStudy !== false).map((p) => ({
    file: `work/${p.slug}/index.html`,
    page: 'case',
    slug: p.slug,
    url: `${siteUrl}work/${p.slug}/`,
    head: head({
      title: `${p.title} case study | Krish Taliyan`,
      description: `${p.summary} ${caseStudies[p.slug].intro}`,
      url: `${siteUrl}work/${p.slug}/`,
      type: 'article',
    }),
  })),
  {
    file: '404.html',
    page: 'missing',
    head: head({ title: 'Page not found | Krish Taliyan', description: 'This page does not exist.', url: siteUrl, noindex: true }),
  },
]

export function render({ page, slug }) {
  const { Page, src } = pages[page]
  const html = renderToString(
    <StrictMode>
      <Page slug={slug} />
    </StrictMode>,
  )
  return { html, src }
}
