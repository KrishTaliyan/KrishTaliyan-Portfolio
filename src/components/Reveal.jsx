import { useEffect, useRef } from 'react'

/**
 * Lifts its children in the first time they come near the viewport. The transition takes
 * 280ms with no delay and starts just before the element is on screen, so text is never faint.
 */
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(
      ([entry]) => {
        // Also show anything already scrolled past, for example after jumping to a section.
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          el.classList.add('is-visible')
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px 4% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
