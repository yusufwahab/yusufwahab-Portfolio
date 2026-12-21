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
        <div className="flex flex-wrap items-start gap-6 pt-7 pb-3 md:gap-12">
          <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-4">
            <p className="mono text-[12.5px] font-medium tracking-[0.16em] text-[var(--amber)]">README.md</p>
            <h1 className="title">
              I turn complex ideas into production-ready products.
            </h1>
            <p className="max-w-[640px] text-[15px] text-[var(--body)]">
              I’m an AI Software Engineer working at the intersection of software engineering and applied artificial intelligence. I build web applications using JavaScript, TypeScript, React.js, Next.js, Tailwind CSS and other frontend frameworks and libraries. I develop backend services and scalable APIs with Python, FastAPI, Node.js, Express.js and other backend technologies, while building cross-platform mobile applications using React Native, Expo and related tools. My experience with data systems includes PostgreSQL, MongoDB, Supabase and other database technologies. I also work with cloud services and infrastructure, including the AWS SDK, Docker and other deployment and integration tools. On the AI side, I develop and integrate intelligent systems using PyTorch, Hugging Face, large language models and other AI/ML technologies, with applications spanning speech recognition, natural language processing, intelligent automation and fraud detection.
            </p>
            <p className="max-w-[640px] text-[15px] text-[var(--body)]">
              I’m an eight-time hackathon winner and the founder of Classence, an adaptive learning platform designed to help Nigerian students prepare more effectively for examinations. Beyond education technology, I’ve worked on products spanning fintech, voice technology and other applied AI solutions. I enjoy taking complex ideas from initial architecture and engineering through implementation, testing and deployment, with a focus on building practical products that solve real-world problems.
            </p>
            <p className="max-w-[640px] text-[15px] text-[var(--body)]">
              Alongside my degree at the University of Lagos (UNILAG), I continuously invest in my technical growth through Frontend Masters, NITHub, HatchDev, Coursera, freeCodeCamp and Scrimba. I complement these with independent research, technical documentation and hands-on experimentation, continually deepening my understanding of software architecture, data structures and algorithms, system design, backend engineering and artificial intelligence.
            </p>
          </div>
          <div className="panel alt w-full overflow-hidden sm:w-[320px]">
            <img
              src={profile.photo.src}
              alt={profile.photo.alt}
              width={profile.photo.width}
              height={profile.photo.height}
              className="h-80 w-full object-cover object-top sm:h-72"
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
          <div className="grid gap-3 md:grid-cols-3">
            {doors.map((d) => (
              <Link key={d.to} to={d.to} className="panel card-link flex min-w-0 flex-col gap-2 p-4">
                <span className="kicker">
                  {d.n} · {d.name}
                </span>
                <span className="text-lg font-semibold">{d.big}</span>
                <span className="text-sm text-[var(--soft)]">{d.text}</span>
                {d.logos && (
                  <span className="flex flex-wrap gap-1.5">
                    {d.logos.map((n) => (
                      <span key={n} className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-2)] bg-[var(--panel-2)]">
                        <Logo name={n} size={14} />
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
