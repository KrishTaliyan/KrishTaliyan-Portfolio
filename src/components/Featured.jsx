import { featured } from '../data'
import { casePath } from '../routes'
import { ArrowRight, ArrowUpRight, GithubIcon } from './Icons'
import { Browser, DesktopShot, Loop, Parallax, Phone, PhoneShot } from './Media'
import Reveal from './Reveal'

const [opsrelay, krikbuzz, finscout] = featured

const accent = (p) => ({ '--accent': p.accent, '--accent2': p.accent2 })

export function ProjectLinks({ p, caseLink = true }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a href={p.live} target="_blank" rel="noreferrer" className="btn-accent">
        <span>
          Live demo<span className="sr-only"> of {p.title}</span>
        </span>
        <ArrowUpRight className="h-4 w-4" />
      </a>
      {caseLink && (
        <a href={casePath(p.slug)} className="btn-ghost">
          <span>
            <span className="sr-only">{p.title} </span>Case study
          </span>
          <ArrowRight className="h-4 w-4" />
        </a>
      )}
      <a href={p.code} target="_blank" rel="noreferrer" className="btn text-slate-200 hover:text-white">
        <GithubIcon className="h-4 w-4" />
        <span>
          Code<span className="sr-only"> for {p.title}</span>
        </span>
      </a>
      {p.liveNote && (
        <span className="rounded-full border px-3 py-1 text-xs font-medium" style={{ color: 'var(--accent)', borderColor: 'color-mix(in srgb, var(--accent) 45%, transparent)' }}>
          {p.liveNote}
        </span>
      )}
    </div>
  )
}

function Meta({ p }) {
  return (
    <p className="text-sm text-slate-300">
      <span style={{ color: 'var(--accent)' }}>{p.subtitle}</span>
      <span aria-hidden="true"> · </span>
      {p.date}
      <span aria-hidden="true"> · </span>
      {p.role}
    </p>
  )
}

const Stack = ({ p }) => <p className="text-sm leading-relaxed text-slate-300">{p.tags.join(' · ')}</p>

function Screen({ p, sizes, buttonClass }) {
  const still = <DesktopShot src={p.desktop} alt={p.desktopAlt} sizes={sizes} />
  return <Browser url={p.live}>{p.loop ? <Loop src={p.loop} still={still} label={p.title} buttonClass={buttonClass} /> : still}</Browser>
}

/** OpsRelay: text on top, one very large screen, highlights as an open grid below. */
function OpsRelay() {
  const p = opsrelay
  return (
    <article
      style={{ ...accent(p), background: 'radial-gradient(60rem 36rem at 78% 8%, rgba(251,146,60,.13), transparent 70%), linear-gradient(180deg, #04211f, #061413 60%, #07080c)' }}
      className="overflow-hidden py-20 sm:py-28"
    >
      <div className="container-x">
        <Reveal className="grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <Meta p={p} />
            <h3 className="mt-4 text-5xl font-semibold tracking-tight text-white sm:text-7xl">{p.title}</h3>
          </div>
          <div>
            <p className="text-lg leading-relaxed text-slate-200">{p.summary}</p>
            <div className="mt-6">
              <ProjectLinks p={p} />
            </div>
          </div>
        </Reveal>

        <div className="relative mt-14 sm:mt-16">
          <Reveal className="lg:mr-[9%]">
            <Screen p={p} sizes="(min-width: 1312px) 1080px, 90vw" />
          </Reveal>
          <Parallax amount={26} className="absolute -bottom-10 right-0 w-[24%] sm:w-[19%]">
            <Phone>
              <PhoneShot src={p.phone} alt={p.phoneAlt} sizes="(min-width: 1312px) 230px, 22vw" />
            </Phone>
          </Parallax>
        </div>

        <Reveal as="dl" className="mt-20 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {p.highlights.map(([t, d], i) => (
            <div key={t} className="border-t pt-4" style={{ borderColor: i % 2 ? 'rgba(251,146,60,.5)' : 'rgba(45,212,191,.5)' }}>
              <dt className="font-semibold text-white">{t}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-slate-300 first-letter:uppercase">{d}</dd>
            </div>
          ))}
        </Reveal>
        <div className="mt-10">
          <Stack p={p} />
        </div>
      </div>
    </article>
  )
}

/** Krikbuzz: text column on the left, phone in front of a browser that runs off the right edge. */
function Krikbuzz() {
  const p = krikbuzz
  return (
    <article
      style={{ ...accent(p), background: 'radial-gradient(46rem 40rem at 82% 40%, rgba(198,255,51,.12), transparent 70%), linear-gradient(180deg, #07080c, #06190d 25%, #04120a 80%, #07080c)' }}
      className="overflow-hidden py-20 sm:py-28"
    >
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <Reveal>
          <Meta p={p} />
          <h3 className="mt-4 text-5xl font-semibold tracking-tight text-white sm:text-6xl">{p.title}</h3>
          <p className="mt-5 text-lg leading-relaxed text-slate-200">{p.summary}</p>
          <ul className="mt-8 space-y-3">
            {p.highlights.map(([t, d]) => (
              <li key={t} className="flex gap-3 text-[15px] leading-relaxed text-slate-300">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: 'var(--accent)' }} aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-white">{t}:</strong> {d}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <ProjectLinks p={p} />
          </div>
          <div className="mt-6">
            <Stack p={p} />
          </div>
        </Reveal>

        <div className="relative pb-10 pl-[14%]">
          <Reveal className="lg:w-[135%]">
            <Screen p={p} sizes="(min-width: 1024px) 860px, 80vw" buttonClass="left-[24%] lg:left-[18%]" />
          </Reveal>
          <Parallax amount={30} className="absolute bottom-0 left-0 w-[31%]">
            <Phone>
              <PhoneShot src={p.phone} alt={p.phoneAlt} sizes="(min-width: 1024px) 210px, 30vw" />
            </Phone>
          </Parallax>
        </div>
      </div>
    </article>
  )
}

/** Fin-Scout: a smaller, calmer split so the first two projects lead. */
function FinScout() {
  const p = finscout
  return (
    <article style={accent(p)} className="py-20 sm:py-28">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <Reveal>
          <Screen p={p} sizes="(min-width: 1024px) 680px, 92vw" />
        </Reveal>
        <Reveal>
          <Meta p={p} />
          <h3 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">{p.title}</h3>
          <p className="mt-5 text-lg leading-relaxed text-slate-200">{p.summary}</p>
          <div className="mt-5">
            <Stack p={p} />
          </div>
          <div className="mt-8">
            <ProjectLinks p={p} />
          </div>
        </Reveal>
      </div>
    </article>
  )
}

export default function Featured() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="container-x pb-14 pt-16">
        <h2 id="projects-title" className="heading">
          Featured projects
        </h2>
        <p className="lede mt-4">Three products you can open and use right now.</p>
      </div>
      <OpsRelay />
      <Krikbuzz />
      <FinScout />
    </section>
  )
}
