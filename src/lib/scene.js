/** Lets a component borrow the background, for example while a project name is hovered. Pass null to give it back. */
export const previewScene = (scene) => window.dispatchEvent(new CustomEvent('scene', { detail: scene }))
