import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAsk } from '../hooks/useAsk'
import Mic from '../components/ui/Mic'
import LogoTags from '../components/ui/LogoTag'
import Welcome from '../components/Welcome'
import * as player from '../lib/player'
import { projects, statusOf } from '../data/projects'
import { profile } from '../data/profile'

const PRIVACY = 'Voice questions are sent for transcription and are not stored. Typed questions stay in your browser.'
const CHIPS = ['Who are you?', 'What have you built?', 'What have you won?', 'Why software?', 'Are you available?']
const SEEN = 'welcomed'
// The welcome screen is only for visitors who arrive on the home page, never on a direct link elsewhere.
const LANDED_ON_HOME = window.location.pathname === '/' && !window.location.hash
const LABEL = { idle: 'Tap to ask', listening: 'Listening…', thinking: 'One moment…', answer: 'Tap to ask' }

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

function AnswerPanel({ ask }) {
  const { result, muted, playing, replay, toggleMute, reset } = ask
  return (
    <div className="flex max-w-[620px] flex-col gap-2.5 rounded-[10px] border border-l-[3px] border-[var(--border)] border-l-[var(--amber)] bg-[var(--panel)] px-[18px] py-4">
      {result.transcript && <p className="mono text-[11.5px] tracking-[0.12em] text-[var(--muted)] uppercase">You asked · “{result.transcript}”</p>}
      <p className="text-[17px] leading-normal">{result.answer}</p>
      {result.links?.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {result.links.map((l) =>
            // Pages of this site use the router; files, email and other sites are plain links.
            l.href.startsWith('/') && !l.href.endsWith('.pdf') ? (
              <Link key={l.href} to={l.href} className="chip amber">
                {l.label} →
              </Link>
            ) : (
              <a key={l.href} href={l.href} className="chip amber" target="_blank" rel="noreferrer">
                {l.label} →
              </a>
            )
          )}
        </div>
      )}
      <div className="flex gap-4 text-sm">
        {result.audio?.length > 0 && (
          <button type="button" className="link min-h-8" onClick={replay}>
            {playing ? 'Stop' : 'Play answer'}
          </button>
        )}
        <button type="button" className="link min-h-8" onClick={reset}>
          Ask another
        </button>
        <button type="button" className="min-h-8 text-[var(--muted-2)]" aria-pressed={muted} onClick={toggleMute}>
          {muted ? 'Unmute' : 'Mute'}
        </button>
      </div>
      <p className="text-xs text-[var(--muted)]">{PRIVACY}</p>
    </div>
  )
}

export default function Home() {
  const ask = useAsk()
  const button = useRef(null)
  const { hash } = useLocation()
  const listening = ask.state === 'listening'
  const [welcome, setWelcome] = useState(() => LANDED_ON_HOME && !localStorage.getItem(SEEN))
  const [question, setQuestion] = useState('')

  const closeWelcome = () => {
    localStorage.setItem(SEEN, '1')
    setWelcome(false)
  }
  const askChip = (text) => {
    player.unlock()
    ask.chip(text)
  }
  const submit = (e) => {
    e.preventDefault()
    if (!question.trim()) return
    askChip(question.trim())
    setQuestion('')
  }

  // Arriving from "Tap to ask" elsewhere focuses the button. It never records by itself.
  useEffect(() => {
    if (hash !== '#ask') return
    button.current?.focus({ preventScroll: true })
    button.current?.scrollIntoView({ block: 'center' })
  }, [hash])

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
      <div className="flex flex-wrap items-stretch gap-12 pt-12 pb-10">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col justify-center gap-5">
          <p className="mono text-[13px] tracking-[0.16em] text-[var(--amber)]">AI SOFTWARE ENGINEER · FULL-STACK · WEB · MOBILE</p>
          <h1 className="title max-w-[760px]" style={{ fontSize: 'clamp(38px, 6vw, 64px)' }}>
            I build software that has to hold up in the real world.
          </h1>
          <p className="max-w-[620px] text-lg text-[var(--soft)]">
            From architecting full-stack systems and building scalable backends to developing intuitive interfaces, mobile applications, and
            integrating AI models, I work across the entire engineering stack to bring products to life.
          </p>
          <div className="flex flex-wrap gap-3 pt-1.5">
            <Link to="/work" className="btn primary">
              View work →
            </Link>
            <Link to="/about" className="btn">
              About →
            </Link>
            <button
              ref={button}
              id="ask"
              type="button"
              className="btn ask"
              onClick={ask.tap}
              disabled={ask.state === 'thinking'}
              aria-label={listening ? 'Listening. Tap to stop' : 'Tap to ask the site by voice'}
            >
              <span className="relative inline-flex h-[22px] w-[22px] items-center justify-center">
                {listening && <span className="ring-pulse" />}
                <Mic size={20} />
              </span>
              {LABEL[ask.state]}
            </button>
          </div>
          <p className="sr-only" aria-live="polite">
            {ask.state === 'answer' ? ask.result.answer : ask.state === 'idle' ? '' : LABEL[ask.state]}
          </p>
          {ask.state !== 'answer' && <p className="text-xs text-[var(--muted)]">{PRIVACY}</p>}
          <form onSubmit={submit} className="flex max-w-[620px] gap-2">
            <label htmlFor="question" className="sr-only">
              Type a question
            </label>
            <input id="question" className="field" value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Or type your question…" maxLength={300} autoComplete="off" />
            <button type="submit" className="btn">
              Ask
            </button>
          </form>
          {ask.chips && <p className="text-sm text-[var(--muted-2)]">The microphone isn’t available. Type your question or tap one below.</p>}
          <div className="flex max-w-[620px] flex-wrap gap-2" role="group" aria-label="Questions you can tap">
            {CHIPS.map((c) => (
              <button key={c} type="button" className="pick" onClick={() => askChip(c)}>
                {c}
              </button>
            ))}
            <button type="button" className="link min-h-11 px-2 text-sm" onClick={() => setWelcome(true)}>
              Replay intro
            </button>
          </div>
          {ask.state === 'answer' && <AnswerPanel ask={ask} />}
        </div>

        <div className="panel alt mx-auto flex w-full max-w-[340px] flex-col self-center overflow-hidden">
          <img
            src={profile.photo.src}
            alt={profile.photo.alt}
            width={profile.photo.width}
            height={profile.photo.height}
            fetchPriority="high"
            className="h-[300px] w-full object-cover object-top"
          />
          <dl className="mono flex flex-col gap-2.5 px-5 py-[18px] text-[12.5px]">
            {FACTS.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3 border-b border-[var(--divider)] pb-2 last:border-b-0 last:pb-0">
                <dt className="tracking-[0.08em] text-[var(--muted)]">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <section className="flex flex-col gap-5 pt-2 pb-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="mono text-[13px] tracking-[0.16em] text-[var(--muted)]">SYSTEMS BOARD</h2>
          <p className="text-sm text-[var(--muted-2)]">
            Selected work.{' '}
            <Link to="/work" className="link">
              View all work →
            </Link>
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BOARD.map(({ slug, desc, metric, role, stack, project }) => {
            const status = statusOf(project)
            return (
              <Link key={slug} to={`/work/${slug}`} className="panel card-link flex flex-col overflow-hidden !rounded-[14px]">
                <img
                  src={project.cover.src}
                  alt={project.cover.alt}
                  width={project.cover.width}
                  height={project.cover.height}
                  loading="lazy"
                  decoding="async"
                  className="h-[140px] w-full object-cover object-top"
                />
                <span className="flex flex-col gap-2.5 px-[18px] pt-4 pb-[18px]">
                  <span className="mono flex items-center gap-2 text-[11.5px] tracking-[0.1em] uppercase" style={{ color: status.color }}>
                    <span className="h-2 w-2 rounded-full" style={{ background: status.color }} />
                    {status.label}
                  </span>
                  <span className="text-[22px] font-semibold">{project.name}</span>
                  <span className="text-sm leading-normal text-[var(--soft)]">{desc}</span>
                  <span className="mono text-xs leading-normal text-[var(--amber)]">{metric}</span>
                  {role && <span className="mono text-[11.5px] text-[var(--muted)]">{role}</span>}
                  <LogoTags names={stack} size={14} />
                </span>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
