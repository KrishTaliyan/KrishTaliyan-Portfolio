import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../hooks'
import { createSignalField } from '../lib/signalField'

/** Animated background for the whole site. Colours follow the [data-scene] section in the middle of the screen. */
export default function SignalField() {
  const canvas = useRef(null)
  useEffect(() => {
    let field = null
    try {
      field = createSignalField(canvas.current, { still: prefersReducedMotion() })
    } catch (error) {
      console.warn('Animated background is off:', error) // a shader problem must never take the page down
    }
    if (!field) return // no WebGL: the CSS gradient behind the canvas stays visible
    canvas.current.style.opacity = 1
    let current = 'home'
    let preview = null
    const apply = () => field.setScene(preview ?? current)
    const onPreview = (e) => {
      preview = e.detail
      apply()
    }
    window.addEventListener('scene', onPreview)
    const seen = new Set()
    const sections = [...document.querySelectorAll('[data-scene]')]
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)))
        const top = sections.filter((s) => seen.has(s)).at(-1)
        if (!top) return
        if (top.dataset.scene !== 'home') preview = null
        current = top.dataset.scene
        apply()
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => {
      io.disconnect()
      window.removeEventListener('scene', onPreview)
      field.destroy()
    }
  }, [])
  return <canvas ref={canvas} className="signal-field" aria-hidden="true" />
}
