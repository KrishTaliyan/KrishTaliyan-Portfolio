import { useEffect, useRef, useState } from 'react'
import { nav, profile } from '../data'
import { useActiveSection } from '../hooks'
import { useScrollFrame } from '../lib/scroll'
import { homePath, sectionHref } from '../routes'
import { CloseIcon, DownloadIcon, MenuIcon } from './Icons'

const ids = nav.map((n) => n.id)

export default function Navbar({ onHome = false }) {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)
  const toggle = useRef(null)

  useScrollFrame((y) => {
    setScrolled(y > 24)
    // Hide while scrolling down, show on the way back up.
    const dy = y - lastY.current
    if (Math.abs(dy) > 6) {
      setHidden(dy > 0 && y > 400)
      lastY.current = y
    }
  })

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      style={{ viewTransitionName: 'site-header' }}
      onFocus={() => setHidden(false)}
      className={`fixed inset-x-0 top-0 z-50 border-b ${open ? '' : 'transition duration-300'} ${hidden && !open ? '-translate-y-full' : ''} ${
        open ? 'border-white/10 bg-ink-950' : scrolled ? 'border-white/10 bg-ink-950/70 backdrop-blur-md' : 'border-transparent'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Main">
        <a href={onHome ? '#home' : homePath} className="flex min-h-11 items-center gap-2.5 font-semibold text-white">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-white text-sm font-bold text-ink-950" aria-hidden="true">
            KT
          </span>
          {profile.name}
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={sectionHref(item.id, onHome)}
                aria-current={active === item.id ? 'true' : undefined}
                className={`grid min-h-11 place-items-center px-3 text-sm transition-colors ${active === item.id ? 'text-white' : 'text-slate-300 hover:text-white'}`}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="ml-3">
            <a href={profile.resume} download="Krish_Taliyan_Resume.pdf" className="btn-ghost !px-4">
              <DownloadIcon className="h-4 w-4" /> Resume
            </a>
          </li>
        </ul>

        <button
          ref={toggle}
          type="button"
          className="-mr-2 grid h-11 w-11 place-items-center text-white lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      <ul id="mobile-menu" hidden={!open} className="container-x border-t border-white/10 pb-5 pt-2 lg:!hidden">
        {nav.map((item) => (
          <li key={item.id}>
            <a href={sectionHref(item.id, onHome)} onClick={() => setOpen(false)} className="flex min-h-12 items-center text-base text-white">
              {item.label}
            </a>
          </li>
        ))}
        <li>
          <a href={profile.resume} download="Krish_Taliyan_Resume.pdf" className="btn-ghost mt-3 w-full">
            <DownloadIcon className="h-4 w-4" /> Resume
          </a>
        </li>
      </ul>
    </header>
  )
}
