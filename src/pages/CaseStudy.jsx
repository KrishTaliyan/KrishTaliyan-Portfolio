import { caseStudies } from '../caseStudies'
import { ArrowRight } from '../components/Icons'
import { Browser, DesktopShot, Phone, PhoneShot } from '../components/Media'
import Page from '../components/Page'
import { ProjectLinks, Screen } from '../components/ProjectParts'
import Reveal from '../components/Reveal'
import Todo from '../components/Todo'
import { featured as allFeatured } from '../data'
import { accentVars, sharedName } from '../lib/scene'
import { casePath, sectionHref } from '../routes'

const featured = allFeatured.filter((p) => p.caseStudy !== false)

function Section({ title, children }) {
  return (
    <Reveal as="section" className="grid gap-x-12 gap-y-5 border-t border-white/10 py-12 lg:grid-cols-[1fr_2.4fr] lg:py-16">
      <h2 className="text-2xl font-semibold tracking-tight text-white">{title}</h2>
      <div className="min-w-0">{children}</div>
    </Reveal>
  )
}

const Prose = ({ items }) => (
  <div className="max-w-[68ch] space-y-4 text-base leading-relaxed text-slate-300 sm:text-lg">
    {items.map((t) => (
      <p key={t}>{t}</p>
    ))}
  </div>
)

/** Layers from the browser down to the data, with labelled links between them. */
function Architecture({ a }) {
  return (
    <figure>
      <div>
        {a.rows.map((row, i) => (
          <div key={row[0].title}>
            <ul className="grid gap-3 sm:auto-cols-fr sm:grid-flow-col">
              {row.map((n) => (
                <li
                  key={n.title}
                  className="rounded-xl border bg-ink-900 p-4"
                  style={{ borderColor: n.key ? 'var(--accent)' : 'rgba(255,255,255,.16)' }}
                >
                  <p className="font-semibold text-white">{n.title}</p>
                  <p className="mt-1 text-sm text-slate-300">{n.text}</p>
                </li>
              ))}
            </ul>
            {a.links[i] && (
              <p className="flex items-center gap-3 py-2 pl-6 text-sm text-slate-300">
                <svg viewBox="0 0 12 36" className="h-9 w-3 shrink-0" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 2v32M2 6l4-4 4 4M2 30l4 4 4-4" />
                </svg>
                {a.links[i]}
              </p>
            )}
          </div>
        ))}
      </div>
      <figcaption className="mt-5 max-w-[68ch] text-base leading-relaxed text-slate-300">{a.caption}</figcaption>
    </figure>
  )
}

export default function CaseStudy({ slug }) {
  const index = featured.findIndex((p) => p.slug === slug)
  const p = featured[index]
  const next = featured[(index + 1) % featured.length]
  const c = caseStudies[slug]

  return (
    <Page>
      <article data-scene={p.scene} className="bg-ink-950/50" style={accentVars(p)}>
        <header className="container-x pb-14 pt-28 sm:pt-36">
          <a href={sectionHref('projects', false)} className="link min-h-11">
            All projects
          </a>
          <h1 className="display mt-4 w-fit text-5xl text-white sm:text-8xl" style={sharedName('title', p.slug)}>
            {p.title}
          </h1>
          <p className="mt-4 text-xl font-medium sm:text-2xl" style={{ color: 'var(--accent)' }}>
            {c.intro}
          </p>
          <p className="lede mt-5">{p.summary}</p>
          <div className="mt-8">
            <ProjectLinks p={p} caseLink={false} />
          </div>
          {c.draft && <Todo note="Krish to check this draft. It was written from the project's README and code." className="mt-6" />}

          <div className={`relative mt-14 ${p.phone ? 'pb-8 sm:pr-[10%]' : ''}`}>
            <div style={sharedName('shot', p.slug)}>
              <Screen p={p} sizes="(min-width: 1312px) 1100px, 92vw" eager />
            </div>
            {p.phone && (
              <Phone className="absolute bottom-0 right-0 w-[24%] sm:w-[19%]">
                <PhoneShot src={p.phone} alt={p.phoneAlt} sizes="(min-width: 1312px) 230px, 22vw" />
              </Phone>
            )}
          </div>
        </header>

        <div className="container-x pb-16">
          <Section title="At a glance">
            <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {[['Role', p.role], ['Date', p.date], ...Object.entries(c.stack)].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-sm text-slate-400">{k}</dt>
                  <dd className="mt-1 text-slate-200">{v}</dd>
                </div>
              ))}
            </dl>
          </Section>
          <Section title="Problem">
            <Prose items={c.problem} />
          </Section>
          {/* A role still marked todo() shows only in `npm run dev`. */}
          {Array.isArray(c.role) ? (
            <Section title="My role">
              <Prose items={c.role} />
            </Section>
          ) : (
            <Todo note={c.role} className="mb-12" />
          )}
          {p.screens && (
            <Section title="Screens">
              <div className="grid gap-10">
                {p.screens.map((s) => (
                  <figure key={s.title}>
                    <Browser url={p.live}>
                      <DesktopShot src={s.src} alt={s.alt} sizes="(min-width: 1024px) 820px, 92vw" />
                    </Browser>
                    <figcaption className="mt-4 text-base leading-relaxed text-slate-300">
                      <strong className="font-semibold text-white">{s.title}.</strong> {s.text}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </Section>
          )}
          <Section title="Architecture">
            <Architecture a={c.architecture} />
          </Section>
          <Section title="Hardest challenge">
            <h3 className="mb-4 text-xl font-semibold text-white">{c.challenge.title}</h3>
            <Prose items={c.challenge.body} />
          </Section>
          <Section title="Key decisions">
            <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {c.decisions.map(([t, d]) => (
                <div key={t}>
                  <dt className="font-semibold text-white">{t}</dt>
                  <dd className="mt-2 leading-relaxed text-slate-300">{d}</dd>
                </div>
              ))}
            </dl>
          </Section>
          <Section title="Result">
            <Prose items={c.result} />
          </Section>
          <Section title="What I'd improve">
            <ul className="max-w-[68ch] list-disc space-y-3 pl-5 text-base leading-relaxed text-slate-300 marker:text-slate-400 sm:text-lg">
              {c.improve.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Section>

          <a href={casePath(next.slug)} className="group flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-12">
            <span>
              <span className="block text-sm text-slate-400">Next case study</span>
              <span className="mt-1 block text-3xl font-semibold tracking-tight text-white sm:text-5xl">{next.title}</span>
            </span>
            <ArrowRight className="h-8 w-8 text-white transition group-hover:translate-x-1" />
          </a>
        </div>
      </article>
    </Page>
  )
}
