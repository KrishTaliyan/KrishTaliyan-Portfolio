/** Lets a component borrow the background, for example while a project name is hovered. Pass null to give it back. */
export const previewScene = (scene) => window.dispatchEvent(new CustomEvent('scene', { detail: scene }))

/** A project's two colours as CSS variables. */
export const accentVars = (p) => ({ '--accent': p.accent, '--accent2': p.accent2 })

/** Elements with the same name on two pages move from one place to the other when the page changes. */
export const sharedName = (part, slug) => ({ viewTransitionName: `${part}-${slug}` })
