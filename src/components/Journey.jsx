import { timeline } from '../data'
import { ArrowUpRight } from './Icons'
import Reveal from './Reveal'

export default function Journey() {
  return (
    <section data-scene="quiet" id="journey" className="section" aria-labelledby="journey-title">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_2fr]">
        <h2 id="journey-title" className="heading">
          Journey
        </h2>
        <ol className="text-shade relative z-10 border-l border-white/15">
          {timeline.map((t) => (
            <Reveal as="li" key={t.title} className="relative grid gap-x-8 gap-y-2 pb-12 pl-8 last:pb-0 sm:grid-cols-[10rem_1fr]">
              <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-slate-300 ring-4 ring-ink-950" aria-hidden="true" />
              <div className="pt-0.5 text-sm">
                <p className="font-medium text-white">{t.when}</p>
                <p className="mt-0.5 text-slate-400">{t.kind}</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">{t.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{t.org}</p>
                <ul className="mt-3 space-y-1.5 text-[15px] leading-relaxed text-slate-300">
                  {t.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                {t.link && (
                  <a href={t.link} target="_blank" rel="noreferrer" className="link mt-2 min-h-11">
                    {t.linkLabel} <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
