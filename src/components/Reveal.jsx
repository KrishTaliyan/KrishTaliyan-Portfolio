import * as m from 'motion/react-m'
import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../hooks'

const tags = { div: m.div, li: m.li, dl: m.dl, section: m.section }
const ease = [0.16, 0.9, 0.2, 1]

/**
 * Lifts its children in the first time they come on screen.
 *
 * The prerendered HTML is always visible. Once the page is running, only elements that are still
 * below the screen are hidden, so nothing flickers and nothing is lost without JavaScript.
 */
export default function Reveal({ as = 'div', from = 'translate(0px, 26px) scale(1)', delay = 0, children, ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(true)
  const Tag = tags[as]

  useEffect(() => {
    if (prefersReducedMotion()) return
    let first = true
    const io = new IntersectionObserver(
      ([entry]) => {
        const { top, height } = entry.boundingClientRect
        if (first && !entry.isIntersecting && (height === 0 || top >= innerHeight)) {
          // Height is 0 while the browser skips a far-away section (content-visibility).
          setShown(false)
        } else if (first || entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
        first = false
      },
      // The tall top margin counts everything above the screen as seen, so jumping to a section
      // also shows the text that was jumped over.
      { rootMargin: '99999px 0px -6% 0px' },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      initial={false}
      animate={shown ? 'shown' : 'hidden'}
      variants={{
        shown: { opacity: 1, transform: 'translate(0px, 0px) scale(1)', transition: { duration: 0.55, ease, delay } },
        hidden: { opacity: 0, transform: from, transition: { duration: 0 } },
      }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
