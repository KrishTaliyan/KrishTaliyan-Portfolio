import { projects, skillGroups, stats } from '../data'
import { ArrowUpRight } from './Icons'
import Reveal from './Reveal'

const [frontend, backend, languages, data, ai, tools] = skillGroups
const [leetcode, hackerrank, cgpa] = stats

function Group({ g, className = '', big = false }) {
  return (
    <Reveal className={`panel p-6 ${className}`}>
      <h3 className="text-sm font-medium text-slate-400">{g.title}</h3>
      <ul className={`mt-4 flex flex-wrap gap-x-5 gap-y-2 font-semibold text-white ${big ? 'text-xl sm:text-2xl' : 'text-lg'}`}>
        {g.items.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </Reveal>
  )
}

function Stat({ s }) {
  const body = (
    <>
      <span className="block text-4xl font-semibold tracking-tight text-white sm:text-5xl">{s.value}</span>
      <span className="mt-3 block text-sm text-slate-300">{s.label}</span>
      {s.link && (
        <span className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-white underline decoration-white/30 underline-offset-4 group-hover:decoration-white">
          {s.linkLabel} <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      )}
    </>
  )
  const cls = 'panel flex h-full flex-col justify-end p-6'
  return (
    <Reveal>
      {s.link ? (
        <a href={s.link} target="_blank" rel="noreferrer" className={`${cls} group items-start transition hover:border-white/25`}>
          {body}
        </a>
      ) : (
        <div className={cls}>{body}</div>
      )}
    </Reveal>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container-x">
        <h2 id="skills-title" className="heading">
          What I work with
        </h2>
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Group g={frontend} big className="col-span-2" />
          <Stat s={leetcode} />
          <Stat s={hackerrank} />
          <Stat s={{ value: projects.length, label: 'Projects live' }} />
          <Stat s={cgpa} />
          <Group g={backend} big className="col-span-2" />
          <Group g={languages} className="col-span-2" />
          <Group g={data} />
          <Group g={ai} />
          <Group g={tools} className="col-span-2 lg:col-span-4" />
        </div>
      </div>
    </section>
  )
}
