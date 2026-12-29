import { projects, skillGroups, stats } from '../data'
import { ArrowUpRight } from './Icons'
import Reveal from './Reveal'

const figures = [...stats, { value: projects.length, label: 'Projects built' }]

/** One row per area, set large. No cards, so the background stays visible between the lines. */
export default function Skills() {
  return (
    <section data-scene="quiet" id="skills" className="section" aria-labelledby="skills-title">
      <div className="container-x">
        <h2 id="skills-title" className="heading">
          What I work with
        </h2>
        <dl className="text-shade relative z-10 mt-14 border-b border-white/15">
          {skillGroups.map((g) => (
            <Reveal key={g.title} className="grid gap-x-10 gap-y-2 border-t border-white/15 py-5 sm:grid-cols-[10rem_1fr] sm:items-baseline">
              <dt className="text-base text-slate-300">{g.title}</dt>
              <dd className="flex flex-wrap gap-x-7 gap-y-1 text-xl font-semibold text-white sm:text-3xl">
                {g.items.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </dd>
            </Reveal>
          ))}
        </dl>
        <ul className="text-shade relative z-10 mt-14 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
          {figures.map((s) => (
            <li key={s.label}>
              <span className="display block text-5xl text-white sm:text-7xl">{s.value}</span>
              <span className="mt-3 block text-sm text-slate-200">{s.label}</span>
              {s.link && (
                <a href={s.link} target="_blank" rel="noreferrer" className="link min-h-11">
                  {s.linkLabel} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
