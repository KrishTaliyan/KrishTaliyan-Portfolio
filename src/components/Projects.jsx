import { featured } from '../data'
import { accentVars, sharedName } from '../lib/scene'
import Flow from './Flow'
import { Parallax, Phone, PhoneShot, Rise } from './Media'
import MoreProjects from './MoreProjects'
import { Meta, ProjectLinks, Screen, Stack } from './ProjectParts'
import Reveal from './Reveal'

/** OpsRelay: text on top, one very large screen, highlights as an open grid below. */
function OpsRelay({ p }) {
  return (
    <article
      id={p.slug}
      data-scene={p.scene}
      style={accentVars(p)}
      className="overflow-hidden py-20 sm:py-28"
    >
      <div className="container-x">
        <Reveal className="grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <Meta p={p} />
            <h3 className="display mt-4 w-fit text-5xl text-white sm:text-7xl lg:text-8xl" style={sharedName('title', p.slug)}>
            {p.title}
          </h3>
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
            <div style={sharedName('shot', p.slug)}>
              <Screen p={p} sizes="(min-width: 1312px) 1080px, 90vw" />
            </div>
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
function Krikbuzz({ p }) {
  return (
    <article
      id={p.slug}
      data-scene={p.scene}
      style={accentVars(p)}
      className="overflow-hidden py-20 sm:py-28"
    >
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <Reveal className="text-shade relative z-10">
          <Meta p={p} />
          <h3 className="display mt-4 w-fit text-5xl text-white sm:text-6xl" style={sharedName('title', p.slug)}>
            {p.title}
          </h3>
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
            <div style={sharedName('shot', p.slug)}>
              <Screen p={p} sizes="(min-width: 1024px) 860px, 80vw" buttonClass="left-[24%] lg:left-[18%]" />
            </div>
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
function FinScout({ p }) {
  return (
    <article id={p.slug} data-scene={p.scene} style={accentVars(p)} className="py-20 sm:py-28">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <Rise>
          <div style={sharedName('shot', p.slug)}>
            <Screen p={p} sizes="(min-width: 1024px) 680px, 92vw" />
          </div>
        </Rise>
        <Reveal className="text-shade relative z-10">
          <Meta p={p} />
          <h3 className="display mt-4 w-fit text-4xl text-white sm:text-6xl" style={sharedName('title', p.slug)}>
            {p.title}
          </h3>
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

/** Text beside the path the data takes. Also used for any project without a layout of its own. */
function Split({ p }) {
  return (
    <article id={p.slug} data-scene={p.scene} style={accentVars(p)} className="overflow-hidden py-20 sm:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal className="text-shade relative z-10">
          <Meta p={p} />
          <h3 className="display mt-4 w-fit text-4xl text-white sm:text-6xl">{p.title}</h3>
          <p className="mt-5 text-lg leading-relaxed text-slate-200">{p.summary}</p>
          {p.highlights && (
            <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {p.highlights.map(([t, d]) => (
                <li key={t} className="text-[15px] leading-relaxed text-slate-300">
                  <strong className="block font-semibold text-white">{t}</strong>
                  <span className="block first-letter:uppercase">{d}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-8">
            <ProjectLinks p={p} />
          </div>
          <div className="mt-6">
            <Stack p={p} />
          </div>
        </Reveal>
        <Rise>{p.flow ? <Flow steps={p.flow} className="gap-3 text-lg" /> : <Screen p={p} sizes="(min-width: 1024px) 620px, 92vw" />}</Rise>
      </div>
    </article>
  )
}

// Layouts are chosen by slug, so reordering `featured` in data.js is always safe.
const layouts = { 'krikbuzz-live': Krikbuzz, opsrelay: OpsRelay, 'fin-scout': FinScout }
const rest = featured.filter((p) => !p.flagship)

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="container-x pb-6 pt-16">
        <Reveal className="text-shade relative z-10 w-fit">
          <h2 id="projects-title" className="heading">
            Projects
          </h2>
          <p className="lede mt-4">More things I have built, from live cricket to incident response.</p>
        </Reveal>
      </div>
      {rest.map((p) => {
        const Layout = layouts[p.slug] ?? Split
        return <Layout key={p.slug} p={p} />
      })}
      <MoreProjects />
    </section>
  )
}
