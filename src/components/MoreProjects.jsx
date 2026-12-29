import { moreProjects } from '../data'
import { ArrowUpRight, GithubIcon } from './Icons'
import { Img, Phone, PhoneShot } from './Media'
import Reveal from './Reveal'
import Todo from './Todo'

const [nearbitez, ...rest] = moreProjects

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
  const p = nearbitez
  return (
    <section id="more" className="section" aria-labelledby="more-title">
      <div className="container-x">
        <h2 id="more-title" className="heading">
          More projects
        </h2>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.35fr]">
          <Reveal className="panel flex flex-col overflow-hidden">
            <div className="p-6 sm:p-8">
              <Title p={p} />
              <p className="mt-4 text-[15px] leading-relaxed text-slate-300">{p.description}</p>
              <p className="mt-4 text-sm text-slate-300">{p.credit}</p>
              <Todo note={p.note} className="mt-3" />
              <p className="mt-4 text-sm text-slate-400">{p.tags.join(' · ')}</p>
              <div className="mt-2">
                <Links p={p} />
              </div>
              <p className="mt-2 text-sm text-slate-400">Screenshots show sample restaurants.</p>
            </div>
            <div className="mt-auto flex max-h-96 items-start justify-center gap-5 overflow-hidden px-8">
              {p.phones.map((src, i) => (
                <Phone key={src} className={`w-[42%] max-w-[13rem] shrink-0 ${i ? 'mt-10' : ''}`}>
                  <PhoneShot src={src} alt={i ? 'NearBitez restaurant list on a phone' : 'NearBitez home screen on a phone'} sizes="210px" />
                </Phone>
              ))}
            </div>
          </Reveal>

          <ul className="flex flex-col divide-y divide-white/10 border-y border-white/10">
            {rest.map((r) => (
              <Reveal as="li" key={r.title} className="grid flex-1 gap-x-6 gap-y-4 py-6 sm:grid-cols-[13rem_1fr] sm:items-center">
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
      </div>
    </section>
  )
}
