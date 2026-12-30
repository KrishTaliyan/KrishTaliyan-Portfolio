import { useRef, useState } from 'react'
import { achievements, certifications } from '../data'
import { lockScroll } from '../lib/scroll'
import { ArrowUpRight, CloseIcon } from './Icons'
import { Img } from './Media'
import Reveal from './Reveal'
import Todo from './Todo'

const cert = { widths: [240, 1000], width: 1000, height: 720 }

export default function Achievements() {
  const dialog = useRef(null)
  const [open, setOpen] = useState(null)

  // A native <dialog> keeps focus inside, closes on Escape and returns focus afterwards.
  const show = (c) => {
    setOpen(c)
    dialog.current.showModal()
    lockScroll(true)
  }

  return (
    <section data-scene="quiet" id="achievements" className="section" aria-labelledby="achievements-title">
      <div className="container-x">
        <h2 id="achievements-title" className="heading">
          Achievements
        </h2>
        <ul className="relative z-10 mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {achievements.map((a, i) => (
            <Reveal as="li" key={a.label} delay={i * 0.08} className="text-shade relative">
              <span className="display block text-7xl text-white sm:text-8xl">{a.value}</span>
              <span className="mt-4 block text-lg text-slate-200">{a.label}</span>
              <a href={a.link} target="_blank" rel="noreferrer" className="link min-h-11">
                {a.linkLabel} <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Reveal>
          ))}
        </ul>
        <h3 className="relative z-10 mt-16 text-2xl font-semibold text-white">Certificates</h3>
        <ul className="text-shade relative z-10 mt-6 border-b border-white/15">
          {certifications.map((c) => (
            <Reveal as="li" key={c.title} className="grid gap-x-10 gap-y-1 border-t border-white/15 py-5 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <h4 className="text-lg font-semibold leading-snug text-white sm:text-xl">{c.title}</h4>
                <p className="mt-1 text-sm text-slate-300">
                  {c.issuer} · {c.date}
                </p>
              </div>
              <div className="flex gap-x-6">
                <button type="button" onClick={() => show(c)} className="link min-h-11">
                  <span>
                    View certificate<span className="sr-only"> for {c.title}</span>
                  </span>
                </button>
                {c.verify?.todo && <Todo note={c.verify} />}
                {typeof c.verify === 'string' && (
                  <a href={c.verify} target="_blank" rel="noreferrer" className="link min-h-11">
                    <span>
                      Verify<span className="sr-only"> {c.title}</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        onClose={() => {
          lockScroll(false)
          setOpen(null)
        }}
        onClick={(e) => e.target === e.currentTarget && dialog.current.close()}
        aria-label={open ? `${open.title} certificate` : 'Certificate'}
        className="m-auto max-w-[min(92vw,56rem)] bg-transparent p-0 backdrop:bg-black/85"
      >
        {open && (
          <div className="relative">
            <Img src={open.image} {...cert} sizes="900px" alt={`${open.title} certificate, ${open.issuer}`} className="block h-auto max-h-[85vh] w-full rounded-lg object-contain" />
            <button type="button" onClick={() => dialog.current.close()} aria-label="Close" className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-black/85 text-white">
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>
        )}
      </dialog>
    </section>
  )
}
