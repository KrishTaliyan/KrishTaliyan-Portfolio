import { useSpring } from 'motion/react'
import { article as Article } from 'motion/react-m'
import { moreProjects } from '../data'
import { prefersReducedMotion } from '../hooks'
import { ArrowUpRight, GithubIcon } from './Icons'
import { Img } from './Media'
import Reveal from './Reveal'

const spring = { stiffness: 240, damping: 24 }
const MAX_TILT = 6 // degrees

function Card({ p }) {
  const rotateX = useSpring(0, spring)
  const rotateY = useSpring(0, spring)

  const tilt = (e) => {
    if (e.pointerType !== 'mouse' || prefersReducedMotion()) return
    const r = e.currentTarget.getBoundingClientRect()
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 2 * MAX_TILT)
    rotateX.set(((e.clientY - r.top) / r.height - 0.5) * -2 * MAX_TILT)
  }
  const settle = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <Article
      onPointerMove={tilt}
      onPointerLeave={settle}
      style={{ '--accent': p.accent, rotateX, rotateY, transformPerspective: 900 }}
      className="card relative isolate flex h-full flex-col rounded-2xl"
    >
      <span className="card-glow" aria-hidden="true" />
      <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-ink-900">
        <div className="overflow-hidden">
          <Img
            src={p.image}
            widths={[420, 840]}
            width={840}
            height={525}
            sizes="(min-width: 1312px) 590px, (min-width: 640px) 46vw, 92vw"
            alt={`${p.title} screenshot`}
            className="card-img h-auto w-full"
          />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h4 className="text-2xl font-semibold tracking-tight text-white">{p.title}</h4>
          <p className="mt-1 text-sm" style={{ color: 'var(--accent)' }}>
            {p.subtitle}
            {p.date && ` · ${p.date}`}
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-300">{p.description}</p>
          <p className="mt-3 text-sm text-slate-400">{p.tags.join(' · ')}</p>
          <div className="mt-auto flex flex-wrap gap-x-6 pt-4">
            {/* This link covers the whole card. The Code link sits above it. */}
            <a href={p.live} target="_blank" rel="noreferrer" className="link min-h-11 after:absolute after:inset-0">
              <span>
                Live demo<span className="sr-only"> of {p.title}</span>
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href={p.code} target="_blank" rel="noreferrer" className="link relative z-10 min-h-11">
              <GithubIcon className="h-4 w-4" />
              <span>
                Code<span className="sr-only"> for {p.title}</span>
              </span>
            </a>
          </div>
        </div>
      </div>
      <span className="card-ring" aria-hidden="true" />
    </Article>
  )
}

export default function MoreProjects() {
  return (
    <section data-scene="quiet" id="more" className="section" aria-labelledby="more-title">
      <div className="container-x">
        <h3 id="more-title" className="heading !text-3xl sm:!text-5xl">
          More projects
        </h3>
        <ul className="relative z-10 mt-12 grid gap-8 sm:grid-cols-2 lg:gap-10">
          {moreProjects.map((p, i) => (
            <Reveal as="li" key={p.title} delay={(i % 2) * 0.08}>
              <Card p={p} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
