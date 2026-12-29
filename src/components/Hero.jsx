import { featured, profile } from '../data'
import { ArrowDown, DownloadIcon, GithubIcon, LinkedinIcon, MailIcon } from './Icons'
import { Browser, DesktopShot, Img, Parallax, Phone, PhoneShot } from './Media'
import Todo from './Todo'

const [opsrelay, krikbuzz] = featured

const SMALL = '(max-width: 1023px)'
const LARGE = '(min-width: 1024px)'

const socials = [
  { href: profile.github, icon: GithubIcon, label: 'GitHub' },
  { href: profile.linkedin, icon: LinkedinIcon, label: 'LinkedIn' },
  { href: `mailto:${profile.email}`, icon: MailIcon, label: 'Email' },
]

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-24 lg:flex lg:pt-20 lg:min-h-[min(100svh,60rem)] lg:items-center lg:pb-8">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.12fr] lg:gap-10">
        <div className="hero-text relative z-10">
          <p className="flex items-center gap-2.5 text-sm font-medium text-slate-300">
            <span className="h-2 w-2 rounded-full bg-mint-400" aria-hidden="true" />
            {profile.openTo}
          </p>
          <h1 className="hero-title mt-4 text-balance font-semibold tracking-tight text-white" style={{ '--d': '40ms' }}>
            <span className="gradient-text">{profile.name}</span> builds <span className="whitespace-nowrap">real-time</span> apps,{' '}
            <span className="whitespace-nowrap">role-based</span> platforms and AI tools.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg" style={{ '--d': '80ms' }}>
            Full-stack developer and B.Tech CSE student at LPU. My latest: an incident handoff platform for on-call teams, and a
            cricket app that never misses a ball.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3" style={{ '--d': '120ms' }}>
            <a href="#projects" className="btn-primary">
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
                  className="grid h-11 w-11 place-items-center rounded-full text-slate-300 transition hover:text-white"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          {profile.availability?.todo ? (
            <Todo note={profile.availability} className="mt-5" />
          ) : (
            <p className="mt-6 text-sm text-slate-400">{profile.availability}</p>
          )}
        </div>

        {/* Phones and tablets get the same composition as one picture: stacked, tilted, rounded
            layers are slow to paint there. Rebuild it if the hero screenshots change (see README). */}
        <div className="-mx-3 sm:mx-auto sm:w-full sm:max-w-[46rem] lg:hidden">
          <Img
            src={`${import.meta.env.BASE_URL}media/hero`}
            widths={[480, 800, 1200]}
            width={1200}
            height={960}
            sizes="(min-width: 768px) 736px, 100vw"
            alt={`Portrait of ${profile.name} beside three app screens: ${opsrelay.desktopAlt}; ${krikbuzz.desktopAlt}; ${krikbuzz.phoneAlt}`}
            eager
            skip={LARGE}
            className="block h-auto w-full"
          />
        </div>

        {/* Product composition */}
        <Parallax amount={14} className="hidden lg:block">
          <div className="hero-stage relative mx-auto w-full max-w-[min(100%,98svh)]">
            <div className="hero-plane relative aspect-[1/0.86]">
              <div className="hero-layer left-[13%] top-0 w-[92%]">
                <div style={{ '--d': '60ms' }}>
                  <Browser url={opsrelay.live}>
                    <DesktopShot src={opsrelay.desktop} alt={opsrelay.desktopAlt} sizes="48vw" eager skip={SMALL} />
                  </Browser>
                </div>
              </div>
              <div className="hero-layer left-0 top-[36%] w-[76%]" style={{ '--z': '50px' }}>
                <div style={{ '--d': '160ms' }}>
                  <Browser url={krikbuzz.live}>
                    <DesktopShot src={krikbuzz.desktop} alt={krikbuzz.desktopAlt} sizes="40vw" eager skip={SMALL} />
                  </Browser>
                </div>
              </div>
              <div className="hero-layer right-[1%] top-[37%] w-[23%]" style={{ '--z': '110px' }}>
                <div style={{ '--d': '260ms' }}>
                  <Phone>
                    <PhoneShot src={krikbuzz.phone} alt={krikbuzz.phoneAlt} sizes="13vw" eager skip={SMALL} />
                  </Phone>
                </div>
              </div>
            </div>
            <figure className="absolute left-0 top-[3%] w-[19%] overflow-hidden rounded-2xl border border-white/20 bg-ink-800 shadow-lg shadow-black/60">
              <Img
                src={`${import.meta.env.BASE_URL}media/profile`}
                widths={[240, 480]}
                width={480}
                height={600}
                sizes="10vw"
                alt="Portrait of Krish Taliyan"
                eager
                skip={SMALL}
                className="block h-auto w-full"
              />
            </figure>
          </div>
        </Parallax>
      </div>
    </section>
  )
}
