import { Link } from 'react-router-dom'
import AboutTabs from '../components/ui/AboutTabs'
import { Logo } from '../components/ui/LogoTag'
import { experience, profile } from '../data/profile'
import { layers, toolCount } from '../data/skills'

const DOOR_LOGOS = ['React', 'TypeScript', 'Python', 'FastAPI', 'Node.js', 'PostgreSQL', 'Expo', 'Vercel']

export default function About() {
  const firstYear = Math.min(...experience.map((j) => Number(j.when.slice(0, 4))))
  const facts = [
    ['BASE', profile.location],
    ['BUILDING', `Since ${profile.since}`],
    ['STUDYING', 'Metallurgical and Materials Eng., UNILAG'],
  ]
  const doors = [
    { to: '/about/stack', n: '01', name: 'Stack', big: `${toolCount} tools · ${layers.length} layers`, text: 'Frontend, backend, mobile, data and AI, payments, testing and cloud.', logos: DOOR_LOGOS },
    { to: '/about/experience', n: '02', name: 'Experience', big: `${experience.length} roles · ${firstYear} to now`, text: 'From frontend tutor to founder and technical lead.' },
    { to: '/about/wins', n: '03', name: 'Trophy case', big: `${profile.wins}× hackathon winner`, text: 'Podiums with photos: AI Startup Challenge, Next Horizon, Thrive-In-Tech, PIDEC.' },
  ]

  return (
    <>
      <AboutTabs />
      <div className="wrap">
        <div className="flex flex-wrap items-start gap-12 pt-10 pb-4">
          <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-4">
            <p className="mono text-[12.5px] font-medium tracking-[0.16em] text-[var(--amber)]">README.md</p>
            <h1 className="title" style={{ fontSize: 'clamp(32px, 4.5vw, 50px)' }}>
              I turn complex ideas into production-ready products.
            </h1>
            <p className="max-w-[640px] text-[17px] text-[var(--body)]">
              I&apos;m an AI Software Engineer. From architecting full-stack systems and building scalable backends to developing intuitive
              interfaces, mobile applications, and integrating AI models, I work across the entire engineering stack to bring products to life.
            </p>
            <p className="max-w-[640px] text-[17px] text-[var(--body)]">
              A nine-time hackathon winner and founder of Classence, I have built and shipped products across many industries, including
              fintech, education, health, agriculture, telecoms and real estate, taking ideas from first architecture to working, real-world
              solutions.
            </p>
            <p className="max-w-[640px] text-[17px] text-[var(--body)]">
              Alongside my degree at UNILAG, I learnt software through Frontend Masters, Python at NitHub, software engineering, data
              structures, algorithms and system design at HatchDev, and courses on Coursera, freeCodeCamp and Scrimba.
            </p>
          </div>
          <div className="panel alt w-full overflow-hidden sm:w-[320px]">
            <img
              src={profile.photo.src}
              alt={profile.photo.alt}
              width={profile.photo.width}
              height={profile.photo.height}
              className="h-[300px] w-full object-cover object-top"
            />
            <dl className="mono flex flex-col gap-2.5 px-5 py-4 text-[12.5px]">
              {facts.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3 border-b border-[var(--divider)] pb-2 last:border-b-0 last:pb-0">
                  <dt className="text-[var(--muted)]">{k}</dt>
                  <dd className="text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <section className="flex flex-col gap-3.5 py-4">
          <h2 className="kicker muted">Go deeper · each opens its own page</h2>
          <div className="flex flex-wrap gap-4">
            {doors.map((d) => (
              <Link key={d.to} to={d.to} className="panel card-link flex min-w-0 flex-[1_1_280px] flex-col gap-3 p-[22px]">
                <span className="kicker">
                  {d.n} · {d.name}
                </span>
                <span className="text-[26px] font-semibold">{d.name}</span>
                <span className="text-[26px]">{d.big}</span>
                <span className="text-sm text-[var(--soft)]">{d.text}</span>
                {d.logos && (
                  <span className="flex flex-wrap gap-1.5">
                    {d.logos.map((n) => (
                      <span key={n} className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-lg border border-[var(--border-2)] bg-[var(--panel-2)]">
                        <Logo name={n} size={18} />
                      </span>
                    ))}
                  </span>
                )}
                <span className="mono mt-auto text-[13px] text-[var(--amber)]">Open →</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
