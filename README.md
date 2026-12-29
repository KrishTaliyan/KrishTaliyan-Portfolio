# Krish Taliyan: Portfolio

Personal portfolio built with **React 19, Vite and Tailwind CSS**, deployed to GitHub Pages at
**https://krishtaliyan.github.io/KrishTaliyan-Portfolio/**.

## Editing content

| What | Where |
| --- | --- |
| Profile, projects, skills, timeline, certificates | `src/data.js` |
| Case study text | `src/caseStudies.js` |
| Resume | `public/Krish_Taliyan_Resume.pdf` |
| Screenshots and demo loops | `public/media/` |

Content still to be filled in is written as `todo('…')` and shows as an amber TODO in
`npm run dev`. It never appears on the published site.
Find them all with `git grep -nE "todo\('|draft: true|web3formsKey = ''" src`.

### Contact form

The form sends through [Web3Forms](https://web3forms.com). Get a free access key and paste it into
`web3formsKey` in `src/data.js`. The key is meant to be public. While it is empty, the form opens the
visitor's email app instead.

### Images

Images are WebP at several widths, named `<name>-<width>.webp`. Desktop screenshots need 640, 1040 and
1600 px wide versions (16:10). Phone screenshots need 260 and 520 px (390 × 844).

### Animated background and hero

`src/lib/signalField.js` draws the light threads with plain WebGL. Each project has its own colours in
`SCENES`. A section picks its colours with `data-scene`, and pointing at a project name in the hero
previews them. The background draws fewer pixels when a device is slow, stops when the tab is hidden, and
is a still picture for visitors who prefer less motion. If threads run behind a paragraph, add
`text-shade relative z-10` to its wrapper.

### Private repositories

A project with `codePublic: false` in `src/data.js` has no Code button. Delete that line once its repository
is public.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173/KrishTaliyan-Portfolio/
npm run build      # production build in dist/
npm run preview    # serve the production build
npm run lint
```

## How the build works

`npm run build` builds the site, then `scripts/prerender.js` writes real HTML for the home page, each case
study (`/work/<slug>/`) and the 404 page, plus `sitemap.xml`. That is why case studies open directly and
survive a refresh on GitHub Pages.

## Deploying

Every push to `main` builds and publishes the site with `.github/workflows/deploy.yml`.

> The repository name appears in `base` in `vite.config.js`, `base` in `scripts/prerender.js` and `siteUrl`
> in `src/data.js`. Update all three if the repository is renamed.
