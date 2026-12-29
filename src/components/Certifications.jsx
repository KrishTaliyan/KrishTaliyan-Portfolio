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
    <section data-scene="quiet" id="certifications" className="section" aria-labelledby="certs-title">
      <div className="container-x">
        <h2 id="certs-title" className="heading">
          Certifications
        </h2>
        <ul className="text-shade relative z-10 mt-14 border-b border-white/15">
          {certifications.map((c) => (
            <li key={c.title} className="grid gap-x-10 gap-y-1 border-t border-white/15 py-5 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <h3 className="text-lg font-semibold leading-snug text-white sm:text-xl">{c.title}</h3>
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
                {c.verify && (
                  <a href={c.verify} target="_blank" rel="noreferrer" className="link min-h-11">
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
