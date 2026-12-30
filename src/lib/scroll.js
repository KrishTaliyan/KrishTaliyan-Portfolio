import Lenis from 'lenis'
import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../hooks'

/**
 * One smooth-scroll engine (Lenis) + one requestAnimationFrame loop for the
 * whole site. Components that react to scroll (parallax, navbar)
 * subscribe with `useScrollFrame` instead of adding their own scroll listeners, so everything updates in the same frame.
 */

let lenis = null
const subscribers = new Set()
// Sections have their own top padding, so stop just above them.
const GAP = 16

export function initSmoothScroll() {
  if (!prefersReducedMotion()) {
    lenis = new Lenis({
      lerp: 0.14, // close to native: smooth, without lagging behind the wheel
      smoothWheel: true,
    })
  }

  let raf = 0
  let lastY = -1
  let lastW = 0
  const loop = (time) => {
    lenis?.raf(time)
    const y = window.scrollY
    const w = window.innerWidth
    if (y !== lastY || w !== lastW) {
      lastY = y
      lastW = w
      const velocity = lenis ? lenis.velocity : 0
      subscribers.forEach((fn) => fn(y, velocity))
    }
    raf = requestAnimationFrame(loop)
  }
  raf = requestAnimationFrame(loop)

  // Route every in-page "#section" link through the smooth scroller.
  const onClick = (e) => {
    const a = e.target.closest?.('a[href^="#"]')
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return
    const id = a.getAttribute('href').slice(1)
    if (!id || !document.getElementById(id)) return
    e.preventDefault()
    scrollToId(id)
    history.replaceState(null, '', `#${id}`)
    // Move keyboard focus with the page, so the next Tab continues from the section.
    const target = document.getElementById(id)
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
  }
  document.addEventListener('click', onClick)

  return () => {
    cancelAnimationFrame(raf)
    document.removeEventListener('click', onClick)
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToId(id, { immediate = false } = {}) {
  const el = document.getElementById(id)
  if (!el) return
  document.documentElement.classList.add('render-all')
  lenis?.resize()
  if (lenis) {
    // Lenis already subtracts the page's scroll-padding-top, so add it back.
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
    lenis.scrollTo(id === 'home' ? 0 : el, { offset: padding - GAP, immediate, duration: 0.9 })
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY - GAP
    window.scrollTo({ top: id === 'home' ? 0 : top, behavior: immediate || prefersReducedMotion() ? 'auto' : 'smooth' })
  }
}

export function lockScroll(locked) {
  if (lenis) lenis[locked ? 'stop' : 'start']()
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

/** Run `fn(scrollY, velocity)` on every frame where the page scrolled or resized. */
export function useScrollFrame(fn) {
  const ref = useRef(fn)
  useEffect(() => {
    ref.current = fn
  })
  useEffect(() => {
    const cb = (y, v) => ref.current(y, v)
    subscribers.add(cb)
    cb(window.scrollY, 0)
    return () => subscribers.delete(cb)
  }, [])
}

/** Like useScrollFrame, but only while `target` is on or near the screen, so far-away sections are never measured. */
export function useNearScrollFrame(target, fn) {
  const ref = useRef(fn)
  useEffect(() => {
    ref.current = fn
  })
  useEffect(() => {
    const cb = () => ref.current()
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return subscribers.delete(cb)
        subscribers.add(cb)
        cb()
      },
      { rootMargin: '60% 0px' },
    )
    io.observe(target.current)
    return () => {
      io.disconnect()
      subscribers.delete(cb)
    }
  }, [target])
}

export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v))
