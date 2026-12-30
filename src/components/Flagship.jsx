import { featured } from '../data'
import { accentVars, sharedName } from '../lib/scene'
import { Parallax, Phone, PhoneShot, Rise } from './Media'
import { Meta, ProjectLinks, Screen } from './ProjectParts'
import Reveal from './Reveal'

const p = featured.find((f) => f.flagship)
const phoneSizes = '(min-width: 1312px) 220px, 26vw'

/** The one project that gets the largest section on the site. */
export default function Flagship() {
  return (
    <section id="featured" aria-labelledby="featured-title" data-scene={p.scene} style={accentVars(p)} className="overflow-hidden py-20 sm:py-32">
      <div id={p.slug} className="container-x">
        <Reveal className="text-shade relative z-10">
          <p className="text-base font-semibold text-white sm:text-lg">Featured project</p>
          <h2 id="featured-title" className="display flagship-title mt-3 w-fit text-white" style={sharedName('title', p.slug)}>
            {p.title}
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-x-16 gap-y-8 lg:grid-cols-2 lg:items-end">
          <Reveal className="text-shade relative z-10">
            <Meta p={p} />
            <p className="mt-3 text-xl leading-relaxed text-slate-100 sm:text-2xl sm:leading-relaxed">{p.summary}</p>
          </Reveal>
          <Reveal delay={0.08} className="text-shade relative z-10 lg:justify-self-end">
            <ProjectLinks p={p} large />
          </Reveal>
        </div>

        <div className="flagship-stage relative mt-14 pb-[16%] sm:mt-20 sm:pb-[9%]">
          <Reveal from="translate(0px, 70px) scale(0.95)" className="relative sm:mx-[7%]">
            <Rise>
              <div style={sharedName('shot', p.slug)}>
                <Screen p={p} sizes="(min-width: 1312px) 1050px, 92vw" buttonClass="left-1/2 -ml-[22px]" />
              </div>
            </Rise>
          </Reveal>
          <Reveal from="translate(-60px, 60px) scale(0.92)" delay={0.12} className="absolute bottom-0 left-0 w-[25%] sm:w-[18%]">
            <Parallax amount={22}>
              <Phone>
                <PhoneShot src={p.phone} alt={p.phoneAlt} sizes={phoneSizes} />
              </Phone>
            </Parallax>
          </Reveal>
          <Reveal from="translate(60px, 60px) scale(0.92)" delay={0.2} className="absolute bottom-[4%] right-0 w-[25%] sm:w-[18%]">
            <Parallax amount={40}>
              <Phone>
                <PhoneShot src={p.phone2} alt={p.phone2Alt} sizes={phoneSizes} />
              </Phone>
            </Parallax>
          </Reveal>
        </div>

        <dl className="relative z-10 mt-16 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {p.highlights.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 0.07} className="text-shade relative">
              <dt className="text-2xl font-semibold tracking-tight text-white">{t}</dt>
              <dd className="mt-2 text-base leading-relaxed text-slate-300 first-letter:uppercase">{d}</dd>
            </Reveal>
          ))}
        </dl>

        <Reveal className="text-shade relative z-10 mt-14 border-t border-white/15 pt-6">
          <h3 className="text-sm text-slate-300">Built with</h3>
          <ul className="mt-3 flex flex-wrap gap-x-7 gap-y-1 text-lg font-semibold text-white sm:text-2xl">
            {p.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
