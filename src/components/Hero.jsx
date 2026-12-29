import { useRef, useState } from 'react'
import { featured, profile } from '../data'
import { previewScene } from '../lib/scene'
import Flow from './Flow'
import { ArrowDown, DownloadIcon, GithubIcon, LinkedinIcon, MailIcon } from './Icons'
import { Browser, DesktopShot, Phone, PhoneShot } from './Media'

const [firstName, lastName] = profile.name.split(' ')

const socials = [
  { href: profile.github, icon: GithubIcon, label: 'GitHub' },
  { href: profile.linkedin, icon: LinkedinIcon, label: 'LinkedIn' },
  { href: `mailto:${profile.email}`, icon: MailIcon, label: 'Email' },
]

function StageItem({ p, eager }) {
  const sizes = '(min-width: 768px) 50vw, 92vw'
  if (p.flow) return <Flow steps={p.flow} className="h-full content-center" />
  if (p.phones)
    return (
      <div className="flex h-full items-center justify-center gap-[5%]">
        {p.phones.map((src, i) => (
          <Phone key={src} className={`w-[31%] ${i ? 'mt-[9%]' : '-mt-[4%]'}`}>
            <PhoneShot src={src} alt={i ? 'NearBitez restaurant list' : 'NearBitez home screen'} sizes="16vw" />
          </Phone>
        ))}
      </div>
    )
  return (
    <div className="relative">
      <Browser url={p.live}>
        <DesktopShot src={p.desktop} alt={p.desktopAlt} sizes={sizes} eager={eager} />
      </Browser>
      {p.phone && (
        <Phone className="absolute -bottom-[14%] -left-[5%] w-[20%]">
          <PhoneShot src={p.phone} alt={p.phoneAlt} sizes="10vw" eager={eager} />
        </Phone>
      )}
    </div>
  )
}

/** Pointing at a project name brings up its screen and turns the whole background to its colours. */
export default function Hero() {
  const [on, setOn] = useState(0)
  const stage = useRef(null)

  const pick = (i) => {
    setOn(i)
    previewScene(featured[i].scene)
  }
  const tilt = (e) => {
    if (e.pointerType !== 'mouse' || !stage.current) return
    stage.current.style.setProperty('--mx', (e.clientX / innerWidth - 0.5).toFixed(3))
    stage.current.style.setProperty('--my', (e.clientY / innerHeight - 0.5).toFixed(3))
  }

  return (
    <section id="home" data-scene="home" onPointerMove={tilt} className="relative overflow-hidden pb-20 pt-24 lg:min-h-[100svh] lg:pb-10">
      <div className="container-x">
        <h1 className="display hero-name text-white">
          {/* One word per line on phones, set here so the line break does not move while the letters widen. */}
          <span className="block sm:inline">{firstName}</span> <span className="block sm:inline">{lastName}</span>
        </h1>
        <div className="mt-7 grid gap-12 md:mt-7 md:grid-cols-[1fr_1.25fr] md:gap-8 lg:gap-14">
          <div className="text-shade relative z-10">
            <p className="max-w-md text-lg leading-relaxed text-slate-100 sm:text-xl">
              Full-stack developer. I build live apps where everyone has to see the same thing at the same moment.
            </p>
            <p className="mt-3 text-[15px] text-slate-300">{profile.openTo}</p>

            <ul className="mt-7" onPointerLeave={() => previewScene(null)}>
              {featured.map((p, i) => (
                <li key={p.slug} style={{ '--accent': p.accent }}>
                  <a
                    href={`#${p.slug}`}
                    aria-current={on === i ? 'true' : undefined}
                    onPointerEnter={() => pick(i)}
                    onFocus={() => pick(i)}
                    className="hero-pick block py-1.5 text-2xl font-semibold tracking-tight lg:text-[1.65rem]"
                  >
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn bg-white text-ink-950 hover:bg-slate-200">
                View my work <ArrowDown className="h-4 w-4" />
              </a>
              <a href={profile.resume} download="Krish_Taliyan_Resume.pdf" className="btn-ghost">
                <DownloadIcon className="h-4 w-4" /> Resume
              </a>
              <div className="flex items-center">
                {socials.map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center rounded-full text-slate-200 transition hover:text-white"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div ref={stage} className="stage relative aspect-[16/11] w-full self-start" aria-live="off">
            {featured.map((p, i) => (
              <div key={p.slug} className="stage-item" data-on={on === i} style={{ '--accent': p.accent, '--accent2': p.accent2 }}>
                <StageItem p={p} eager={i === 0} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
