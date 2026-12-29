import { moreProjects } from '../data'
import { ArrowUpRight, GithubIcon } from './Icons'
import { Img } from './Media'
import Reveal from './Reveal'

const rest = moreProjects

function Links({ p }) {
  return (
    <div className="flex flex-wrap gap-x-5">
      <a href={p.live} target="_blank" rel="noreferrer" className="link min-h-11">
        <span>
          Live demo<span className="sr-only"> of {p.title}</span>
        </span>
        <ArrowUpRight className="h-4 w-4" />
      </a>
      <a href={p.code} target="_blank" rel="noreferrer" className="link min-h-11">
        <GithubIcon className="h-4 w-4" />
        <span>
          Code<span className="sr-only"> for {p.title}</span>
        </span>
      </a>
    </div>
  )
}

const Title = ({ p }) => (
  <>
    <h3 className="text-xl font-semibold text-white">{p.title}</h3>
    <p className="mt-1 text-sm text-slate-400">
      {p.subtitle}
      {p.date && ` · ${p.date}`}
    </p>
  </>
)

export default function MoreProjects() {
  return (
    <section data-scene="quiet" id="more" className="section" aria-labelledby="more-title">
      <div className="container-x">
        <h2 id="more-title" className="heading">
          More projects
        </h2>

                  <ul className="text-shade relative z-10 mt-12 grid gap-x-14 lg:grid-cols-2">
            {rest.map((r) => (
              <Reveal as="li" key={r.title} className="grid gap-x-6 gap-y-4 border-t border-white/15 py-8 sm:grid-cols-[13rem_1fr] sm:items-center">
                <Img
                  src={r.image}
                  widths={[420, 840]}
                  width={840}
                  height={525}
                  sizes="(min-width: 640px) 210px, 90vw"
                  alt={`${r.title} screenshot`}
                  className="h-auto w-full rounded-lg border border-white/10"
                />
                <div>
                  <Title p={r} />
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{r.description}</p>
                  <Links p={r} />
                </div>
              </Reveal>
            ))}
          </ul>
      </div>
    </section>
  )
}
