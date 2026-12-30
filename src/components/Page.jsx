import { LazyMotion } from 'motion/react'
import { whenIdle } from '../hooks'
import Footer from './Footer'
import Navbar from './Navbar'
import SignalField from './SignalField'

const motionFeatures = () =>
  new Promise(whenIdle).then(() => import('../lib/motionFeatures')).then((mod) => mod.default)

/** Shared frame: skip link, animated background, navigation and footer. */
export default function Page({ onHome = false, children }) {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <a href="#main" className="sr-only z-[80] rounded-full bg-white px-4 py-2 text-ink-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <SignalField />
      <Navbar onHome={onHome} />
      <main id="main" tabIndex={-1} className="relative outline-none">
        <LazyMotion features={motionFeatures} strict>
          {children}
        </LazyMotion>
      </main>
      <Footer />
    </div>
  )
}
