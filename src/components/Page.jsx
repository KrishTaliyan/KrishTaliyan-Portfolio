import Footer from './Footer'
import Navbar from './Navbar'
import SignalField from './SignalField'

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
        {children}
      </main>
      <Footer />
    </div>
  )
}
