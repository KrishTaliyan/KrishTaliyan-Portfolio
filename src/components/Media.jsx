import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../hooks'
import { clamp, useNearScrollFrame } from '../lib/scroll'
import { PauseIcon, PlayIcon } from './Icons'

/** Responsive WebP. `src` has no extension: files are named `<src>-<width>.webp`. */
export function Img({ src, widths, width, height, sizes, alt, eager = false, className = '' }) {
  return (
    <img
      src={`${src}-${widths.at(-1)}.webp`}
      srcSet={widths.map((w) => `${src}-${w}.webp ${w}w`).join(', ')}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      className={className}
    />
  )
}

export const DesktopShot = (p) => <Img widths={[640, 1040, 1600]} width={1440} height={900} className="block h-auto w-full" {...p} />
export const PhoneShot = (p) => <Img widths={[260, 520]} width={390} height={844} className="block h-auto w-full" {...p} />

/** A plain browser window. `url` is shown in the address bar. */
export function Browser({ url, children, className = '' }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-white/15 bg-ink-800 shadow-[0_12px_24px_-10px_rgba(0,0,0,.8)] ${className}`}>
      <div className="flex items-center gap-3 border-b border-white/10 px-3 py-2" aria-hidden="true">
        <span className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
        </span>
        {url && <span className="truncate text-[10px] text-slate-400">{url.replace(/^https?:\/\/|\/$/g, '')}</span>}
      </div>
      <div className="relative">{children}</div>
    </div>
  )
}

export function Phone({ children, className = '' }) {
  return (
    <div className={className}>
      {/* Percentage padding is measured from the wrapper above, so the bezel scales with the phone. */}
      <div className="rounded-[14%/6.6%] border border-white/20 bg-black p-[3%] shadow-[0_12px_24px_-8px_rgba(0,0,0,.85)]">
        <div className="overflow-hidden rounded-[12%/5.6%]">{children}</div>
      </div>
    </div>
  )
}

/**
 * Muted demo loop over its still image. The video downloads only when it is on screen, and
 * never by itself for visitors who prefer less motion. They can still press play.
 */
export function Loop({ src, still, label, buttonClass = 'left-3' }) {
  const video = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)
  const pausedByUser = useRef(false)

  useEffect(() => {
    if (prefersReducedMotion() || navigator.connection?.saveData) return
    const el = video.current
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) el.pause()
        else if (!pausedByUser.current) el.play().catch(() => {})
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const toggle = () => {
    const el = video.current
    pausedByUser.current = !el.paused
    if (el.paused) el.play().catch(() => {})
    else el.pause()
  }

  return (
    <>
      {still}
      <video
        ref={video}
        src={src}
        muted
        loop
        playsInline
        preload="none"
        width={1280}
        height={800}
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => {
          setPlaying(true)
          setStarted(true)
        }}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${started ? 'opacity-100' : 'opacity-0'}`}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? 'Pause' : 'Play'} ${label} demo`}
        className={`absolute bottom-3 grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-black/75 text-white transition hover:bg-black ${buttonClass}`}
      >
        {playing ? <PauseIcon className="h-4 w-4" /> : <PlayIcon className="h-4 w-4" />}
      </button>
    </>
  )
}

/** Lays a screen back in 3D while it enters, and stands it up by the time it reaches the middle. */
export function Rise({ className = '', children }) {
  const outer = useRef(null)
  const inner = useRef(null)
  useNearScrollFrame(outer, () => {
    if (!inner.current || prefersReducedMotion()) return
    const top = outer.current.getBoundingClientRect().top / innerHeight
    if (top > 1.4) return
    const r = clamp((top - 0.3) / 0.65)
    inner.current.style.setProperty('--r', (r * r).toFixed(3))
  })
  return (
    <div ref={outer} className={className}>
      <div ref={inner} className="rise">
        {children}
      </div>
    </div>
  )
}

/** Gentle vertical drift while scrolling. `amount` is the largest shift in pixels. */
export function Parallax({ amount = 24, className = '', children }) {
  const outer = useRef(null)
  const inner = useRef(null)
  useNearScrollFrame(outer, () => {
    if (!inner.current || prefersReducedMotion()) return
    const r = outer.current.getBoundingClientRect()
    if (r.bottom < -100 || r.top > innerHeight + 100) return
    const p = clamp((r.top + r.height / 2) / innerHeight, 0, 1) - 0.5
    inner.current.style.transform = `translate3d(0, ${(p * 2 * amount).toFixed(1)}px, 0)`
  })
  return (
    <div ref={outer} className={className}>
      <div ref={inner}>{children}</div>
    </div>
  )
}
