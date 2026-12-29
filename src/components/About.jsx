import { about, profile } from '../data'
import { Img } from './Media'
import Reveal from './Reveal'
import Terminal from './Terminal'

export default function About() {
  return (
    <section data-scene="quiet" id="about" className="section" aria-labelledby="about-title">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <Reveal className="text-shade relative z-10">
          <Img
            src={`${import.meta.env.BASE_URL}media/profile`}
            widths={[240, 480]}
            width={480}
            height={600}
            sizes="144px"
            alt="Portrait of Krish Taliyan"
            className="mb-8 h-auto w-36 rounded-2xl"
          />
          <h2 id="about-title" className="heading">
            About me
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-400">Based in {profile.location}</p>
        </Reveal>
        <Reveal>
          <p className="text-shade relative z-10 mb-3 w-fit text-sm text-slate-300">Prefer a command line? Ask the terminal.</p>
          <div className="relative z-10">
            <Terminal />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
