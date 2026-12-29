import { useRef, useState } from 'react'
import { certifications } from '../data'
import { lockScroll } from '../lib/scroll'
import { ArrowUpRight, CloseIcon } from './Icons'
import { Img } from './Media'

const cert = { widths: [240, 1000], width: 1000, height: 720 }

export default function Certifications() {
  const dialog = useRef(null)
  const [open, setOpen] = useState(null)

  // A native <dialog> keeps focus inside, closes on Escape and returns focus afterwards.
  const show = (c) => {
    setOpen(c)
    dialog.current.showModal()
    lockScroll(true)
  }

  return (
    <section id="certifications" className="py-16" aria-labelledby="certs-title">
      <div className="container-x">
        <h2 id="certs-title" className="text-2xl font-semibold tracking-tight text-white">
          Certifications
        </h2>
        <ul className="mt-6 grid gap-x-8 gap-y-5 border-t border-white/10 pt-6 md:grid-cols-3">
          {certifications.map((c) => (
            <li key={c.title} className="flex items-start gap-4">
              <button
                type="button"
                onClick={() => show(c)}
                aria-label={`View certificate: ${c.title}`}
                className="w-24 shrink-0 overflow-hidden rounded-md border border-white/15 transition hover:border-white/50"
              >
                <Img src={c.image} {...cert} sizes="96px" alt="" className="block aspect-[4/3] h-auto w-full object-cover" />
              </button>
              <div>
                <h3 className="text-sm font-semibold leading-snug text-white">{c.title}</h3>
                <p className="mt-1 text-sm text-slate-400">
                  {c.issuer} · {c.date}
                </p>
                {c.verify && (
                  <a href={c.verify} target="_blank" rel="noreferrer" className="link min-h-9">
                    <span>
                      Verify<span className="sr-only"> {c.title}</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </li>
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
