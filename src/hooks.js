import { useEffect, useState } from 'react'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Runs `fn` once the browser has nothing urgent to do. Returns a function that cancels it. */
export function whenIdle(fn) {
  if (!window.requestIdleCallback) {
    const id = setTimeout(fn, 300)
    return () => clearTimeout(id)
  }
  const id = requestIdleCallback(fn, { timeout: 2000 })
  return () => cancelIdleCallback(id)
}

/** Returns the id of the section currently in the middle of the viewport. */
export function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  useEffect(() => {
    const seen = new Set()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? seen.add(e.target.id) : seen.delete(e.target.id)))
        setActive(ids.find((id) => seen.has(id)) ?? null)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [ids])
  return active
}
