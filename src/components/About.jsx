import { about, profile } from '../data'
import Reveal from './Reveal'
import Terminal from './Terminal'

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <Reveal>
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
          <p className="mb-3 text-sm text-slate-300">Prefer a command line? Ask the terminal.</p>
          <Terminal />
        </Reveal>
      </div>
    </section>
  )
}
