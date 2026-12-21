import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAsk } from '../hooks/useAsk'
import AskCard from '../components/ask/AskCard'
import Socials from '../components/ui/Socials'
import LogoTags from '../components/ui/LogoTag'
import Welcome from '../components/Welcome'
import * as player from '../lib/player'
import { projects, statusOf } from '../data/projects'
import { profile } from '../data/profile'

const CHIPS = ['Who are you?', 'What have you built?', 'What have you won?', 'Why software?', 'Are you available?']
const SEEN = 'welcomed'
// The welcome screen is only for visitors who arrive on the home page, never on a direct link elsewhere.
const LANDED_ON_HOME = window.location.pathname === '/' && !window.location.hash

const BOARD = [
  { slug: 'avenza', desc: 'Voice banking: speak a transfer, approve it with your fingerprint.', metric: '415 tests · hash-chained audit log', stack: ['FastAPI', 'React', 'WebAuthn'] },
  { slug: 'beta', desc: 'A voice-first business manager for Nigerian informal traders.', metric: '10-trader pilot · 4 languages', stack: ['React', 'Express', 'Modal'] },
  { slug: 'kampus-trade', desc: 'A campus marketplace with payments held in escrow.', metric: '19 migrations · escrow ledger', stack: ['Next.js', 'FastAPI', 'PostgreSQL'] },
  { slug: 'voxcare', desc: 'Healthcare access for Deaf and speech-impaired people.', metric: 'Top 5 · AMSUL Ideathon', role: 'Backend and AI engineer on a team of five', stack: ['React', 'TypeScript', 'Vite'] },
].map((card) => ({ ...card, project: projects.find((p) => p.slug === card.slug) }))

const FACTS = [
  ['STATUS', 'Available for work'],
  ['BASE', profile.location],
  ['BUILDING', `Since ${profile.since}`],
  ['HACKATHONS', `${profile.wins}× wins`],
  ['FOUNDER', 'Classence'],
]

export default function Home() {
  const ask = useAsk()
  const [welcome, setWelcome] = useState(() => LANDED_ON_HOME && !localStorage.getItem(SEEN))

  const closeWelcome = () => {
    localStorage.setItem(SEEN, '1')
    setWelcome(false)
  }
  const askChip = (text) => {
    player.unlock()
    ask.chip(text)
  }

  return (
    <div className="wrap">
      {welcome && (
        <Welcome
          questions={CHIPS.slice(0, 3)}
          onClose={closeWelcome}
          onAsk={(text) => {
            closeWelcome()
            askChip(text)
          }}
          onVoice={() => {
            closeWelcome()
            ask.tap()
          }}
        />
      )}
      <div className="grid gap-5 pt-7 pb-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start lg:gap-x-12">
        <div className="relative isolate flex min-w-0 flex-col justify-end gap-4 overflow-hidden rounded-2xl border border-[var(--border)] px-4 pt-56 pb-5 md:min-h-[420px] md:justify-center md:p-8 md:*:max-w-[430px] lg:min-h-[440px]">
          <img
            src={profile.photo.src}
            alt={profile.photo.alt}
            width={profile.photo.width}
            height={profile.photo.height}
            fetchPriority="high"
            className="absolute inset-x-0 top-0 -z-20 h-[380px] w-full object-cover object-[center_15%] md:inset-y-0 md:right-0 md:bottom-auto md:left-auto md:h-[108%] md:w-[46%] md:!max-w-none"
          />
          <div aria-hidden="true" className="hero-fade absolute inset-0 -z-10 md:!max-w-none" />
          <p className="mono text-[11.5px] tracking-[0.16em] text-[var(--amber)]">AI SOFTWARE ENGINEER · FULL-STACK · WEB · MOBILE</p>
          <h1 className="title max-w-[640px]" style={{ fontSize: 'clamp(30px, 3.4vw, 42px)' }}>
            I build software that has to hold up in the real world.
          </h1>
          <p className="max-w-[580px] text-[15px] text-[var(--soft)] md:text-base">
            From architecting full-stack systems and building scalable backends to developing intuitive interfaces, mobile applications, and
            integrating AI models, I work across the entire engineering stack to bring products to life.
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link to="/work" className="btn primary">
              View work →
            </Link>
            <Link to="/about" className="btn">
              About →
            </Link>
            <Socials className="sm:ml-2" />
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          <AskCard ask={ask} questions={CHIPS} onAsk={askChip} onReplayIntro={() => setWelcome(true)} />
            <dl className="grid grid-cols-2 lg:!grid-cols-2 gap-px overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-3">
              {FACTS.map(([k, v]) => (
                <div key={k} className="bg-[var(--panel)] px-3.5 py-2.5 last:col-span-2 sm:last:col-span-2">
                  <dt className="mono text-[10px] tracking-[0.1em] text-[var(--muted)]">{k}</dt>
                  <dd className="text-[13px] font-medium">{v}</dd>
                </div>
              ))}
            </dl>
        </div>
      </div>

      <section className="flex flex-col gap-3.5 pt-2 pb-2">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="mono text-[13px] tracking-[0.16em] text-[var(--muted)]">SYSTEMS BOARD</h2>
          <p className="text-sm text-[var(--muted-2)]">
            Selected work.{' '}
            <Link to="/work" className="link">
              View all work →
            </Link>
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {BOARD.map(({ slug, desc, metric, role, stack, project }) => {
            const status = statusOf(project)
            return (
              <Link key={slug} to={`/work/${slug}`} className="panel card-link flex flex-col overflow-hidden !rounded-xl">
                <img
                  src={project.cover.src}
                  alt={project.cover.alt}
                  width={project.cover.width}
                  height={project.cover.height}
                  loading="lazy"
                  decoding="async"
                  className="h-24 w-full object-cover object-top md:h-32"
                />
                <span className="flex flex-col gap-1.5 p-3 md:p-4">
                  <span className="mono flex items-center gap-2 text-[11.5px] tracking-[0.1em] uppercase" style={{ color: status.color }}>
                    <span className="h-2 w-2 rounded-full" style={{ background: status.color }} />
                    {status.label}
                  </span>
                  <span className="text-base font-semibold md:text-lg">{project.name}</span>
                  <span className="text-xs leading-normal text-[var(--soft)] md:text-[13px]">{desc}</span>
                  <span className="mono text-[11px] leading-normal text-[var(--amber)]">{metric}</span>
                  {role && <span className="mono text-[11.5px] text-[var(--muted)]">{role}</span>}
                  <LogoTags names={stack} size={12} className="hidden md:flex" />
                </span>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
