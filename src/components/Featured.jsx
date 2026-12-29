import { featured } from '../data'
import { casePath } from '../routes'
import { ArrowRight, ArrowUpRight, GithubIcon } from './Icons'
import Flow from './Flow'
import { Browser, DesktopShot, Loop, Parallax, Phone, PhoneShot, Rise } from './Media'
import Reveal from './Reveal'

const [opsrelay, krikbuzz, finscout, nearbitez, email] = featured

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
      {caseLink && p.caseStudy !== false && (
        <a href={casePath(p.slug)} className="btn-ghost">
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

function Meta({ p }) {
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
      id={p.slug}
      data-scene={p.scene}
      style={accent(p)}
      className="overflow-hidden py-20 sm:py-28"
    >
      <div className="container-x">
        <Reveal className="grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <Meta p={p} />
            <h3 className="display mt-4 text-5xl text-white sm:text-7xl lg:text-8xl">{p.title}</h3>
          </div>
          <div className="text-shade relative z-10">
            <p className="text-lg leading-relaxed text-slate-200">{p.summary}</p>
            <div className="mt-6">
              <ProjectLinks p={p} />
            </div>
          </div>
        </Reveal>

        <div className="relative mt-14 sm:mt-16">
          <Rise className="lg:mr-[9%]">
            <Screen p={p} sizes="(min-width: 1312px) 1080px, 90vw" />
          </Rise>
          <Parallax amount={26} className="absolute -bottom-10 right-0 w-[24%] sm:w-[19%]">
            <Phone>
              <PhoneShot src={p.phone} alt={p.phoneAlt} sizes="(min-width: 1312px) 230px, 22vw" />
            </Phone>
          </Parallax>
        </div>

        <Reveal as="dl" className="text-shade relative z-10 mt-20 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {p.highlights.map(([t, d], i) => (
            <div key={t} className="border-t pt-4" style={{ borderColor: i % 2 ? 'rgba(251,146,60,.5)' : 'rgba(45,212,191,.5)' }}>
              <dt className="font-semibold text-white">{t}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-slate-300 first-letter:uppercase">{d}</dd>
            </div>
          ))}
        </Reveal>
        <div className="text-shade relative z-10 mt-10 w-fit">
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
      id={p.slug}
      data-scene={p.scene}
      style={accent(p)}
      className="overflow-hidden py-20 sm:py-28"
    >
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <Reveal className="text-shade relative z-10">
          <Meta p={p} />
          <h3 className="display mt-4 text-5xl text-white sm:text-6xl">{p.title}</h3>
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
          <Rise className="lg:w-[135%]">
            <Screen p={p} sizes="(min-width: 1024px) 860px, 80vw" buttonClass="left-[24%] lg:left-[18%]" />
          </Rise>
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
    <article id={p.slug} data-scene={p.scene} style={accent(p)} className="py-20 sm:py-28">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <Rise>
          <Screen p={p} sizes="(min-width: 1024px) 680px, 92vw" />
        </Rise>
        <Reveal className="text-shade relative z-10">
          <Meta p={p} />
          <h3 className="display mt-4 text-4xl text-white sm:text-6xl">{p.title}</h3>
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

/** NearBitez and Email Scheduler: text beside whatever best shows the product. */
function Split({ p, flip = false, children }) {
  return (
    <article id={p.slug} data-scene={p.scene} style={accent(p)} className="overflow-hidden py-20 sm:py-28">
      <div className={`container-x grid items-center gap-14 lg:gap-20 ${flip ? 'lg:grid-cols-[1fr_1.1fr]' : 'lg:grid-cols-[1.1fr_1fr]'}`}>
        <div className={flip ? 'lg:order-2' : 'order-2 lg:order-1'}>{children}</div>
        <Reveal className={`text-shade relative z-10 ${flip ? '' : 'order-1 lg:order-2'}`}>
          <Meta p={p} />
          <h3 className="display mt-4 text-4xl text-white sm:text-6xl">{p.title}</h3>
          <p className="mt-5 text-lg leading-relaxed text-slate-200">{p.summary}</p>
          <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {p.highlights.map(([t, d]) => (
              <li key={t} className="text-[15px] leading-relaxed text-slate-300">
                <strong className="block font-semibold text-white">{t}</strong>
                <span className="block first-letter:uppercase">{d}</span>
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
      </div>
    </article>
  )
}

export default function Featured() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="container-x pb-14 pt-16">
        <div className="text-shade relative z-10 w-fit">
          <h2 id="projects-title" className="heading">
            Featured projects
          </h2>
          <p className="lede mt-4">Five products, from incident response to food delivery.</p>
        </div>
      </div>
      <OpsRelay />
      <Krikbuzz />
      <FinScout />
      <Split p={nearbitez} flip>
        <div className="flex items-start justify-center gap-[6%]">
          {nearbitez.phones.map((src, i) => (
            <Parallax key={src} amount={i ? 46 : -18} className={`w-[40%] ${i ? 'mt-[14%]' : ''}`}>
              <Phone>
                <PhoneShot src={src} alt={i ? 'NearBitez restaurant list on a phone' : 'NearBitez home screen on a phone'} sizes="(min-width: 1024px) 250px, 38vw" />
              </Phone>
            </Parallax>
          ))}
        </div>
      </Split>
      <Split p={email}>
        <Rise>
          <Flow steps={email.flow} className="gap-3 text-lg" />
        </Rise>
      </Split>
    </section>
  )
}
