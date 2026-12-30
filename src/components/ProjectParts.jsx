import { casePath } from '../routes'
import { ArrowRight, ArrowUpRight, GithubIcon } from './Icons'
import { Browser, DesktopShot, Loop } from './Media'

export function ProjectLinks({ p, caseLink = true, large = false }) {
  const size = large ? 'min-h-14 px-8 text-base' : ''
  return (
    <div className="flex flex-wrap items-center gap-3">
      {!p.liveHidden && (
        <a href={p.live} target="_blank" rel="noreferrer" className={`btn-accent ${size}`}>
          <span>
            Live demo<span className="sr-only"> of {p.title}</span>
          </span>
          <ArrowUpRight className={large ? 'h-5 w-5' : 'h-4 w-4'} />
        </a>
      )}
      {caseLink && p.caseStudy !== false && (
        <a href={casePath(p.slug)} className={`btn-ghost ${size}`}>
          <span>
            <span className="sr-only">{p.title} </span>Case study
          </span>
          <ArrowRight className="h-4 w-4" />
        </a>
      )}
      {p.codePublic !== false && (
        <a href={p.code} target="_blank" rel="noreferrer" className="btn text-slate-200 hover:text-white">
          <GithubIcon className="h-4 w-4" />
          <span>
            Code<span className="sr-only"> for {p.title}</span>
          </span>
        </a>
      )}
      {p.liveNote && (
        <span className="rounded-full border px-3 py-1 text-xs font-medium" style={{ color: 'var(--accent)', borderColor: 'color-mix(in srgb, var(--accent) 45%, transparent)' }}>
          {p.liveNote}
        </span>
      )}
    </div>
  )
}

export function Meta({ p }) {
  return (
    <p className="text-sm text-slate-300">
      <span style={{ color: 'var(--accent)' }}>{p.subtitle}</span>
      <span aria-hidden="true"> · </span>
      {p.date}
      <span aria-hidden="true"> · </span>
      {p.role ?? p.category}
    </p>
  )
}

export const Stack = ({ p }) => <p className="text-sm leading-relaxed text-slate-300">{p.tags.join(' · ')}</p>

export function Screen({ p, sizes, buttonClass, eager }) {
  const still = <DesktopShot src={p.desktop} alt={p.desktopAlt} sizes={sizes} eager={eager} />
  return <Browser url={p.live}>{p.loop ? <Loop src={p.loop} still={still} label={p.title} buttonClass={buttonClass} /> : still}</Browser>
}
