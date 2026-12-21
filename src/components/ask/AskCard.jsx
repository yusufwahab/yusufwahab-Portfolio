import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Mic from '../ui/Mic'
import { profile } from '../../data/profile'

const PRIVACY = 'Voice questions are sent for transcription and are not stored. Typed questions stay in your browser.'
const STATUS = { idle: 'Ask me anything', listening: 'Listening… tap the mic when done', thinking: 'One moment…', answer: 'In my own voice' }

const ICONS = {
  play: <path d="M8 5v14l11-7z" />,
  stop: <path d="M7 7h10v10H7z" />,
  sound: <path d="M4 9v6h4l5 4V5L8 9H4zm12-1a5 5 0 0 1 0 8v-2a3 3 0 0 0 0-4V8z" />,
  muted: <path d="M4 9v6h4l5 4V5L8 9H4zm11.5.5L17 8l2 2 2-2 1.5 1.5-2 2 2 2L21 15l-2-2-2 2-1.5-1.5 2-2z" />,
  send: <path d="M4 12l16-8-6 16-3-6z" />,
}

function Icon({ name, size = 16 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      {ICONS[name]}
    </svg>
  )
}

function ResultLink({ link }) {
  // Pages of this site use the router; files, email and other sites are plain links.
  return link.href.startsWith('/') && !link.href.endsWith('.pdf') ? (
    <Link to={link.href} className="chip amber">
      {link.label} →
    </Link>
  ) : (
    <a href={link.href} className="chip amber" target="_blank" rel="noreferrer">
      {link.label} →
    </a>
  )
}

function Answer({ ask }) {
  const { result, playing, muted, replay, toggleMute, reset } = ask
  return (
    <div className="flex flex-col gap-3">
      {result.transcript && <p className="max-w-[85%] self-end rounded-2xl rounded-br-sm bg-[var(--border)] px-3 py-1.5 text-[13px]">{result.transcript}</p>}
      <div className="rounded-2xl rounded-bl-sm border border-[var(--border)] bg-[var(--deep)] p-3.5">
        <div className="mb-2.5 flex items-center gap-2.5">
          {result.audio?.length > 0 && (
            <button type="button" className="icon-btn solid" onClick={replay} aria-label={playing ? 'Stop' : 'Play answer'}>
              <Icon name={playing ? 'stop' : 'play'} />
            </button>
          )}
          <span className={`equaliser ${playing ? 'on' : ''}`} aria-hidden="true">
            {Array.from({ length: 18 }, (_, i) => (
              <i key={i} style={{ animationDelay: `${(i % 6) * 0.13}s` }} />
            ))}
          </span>
          <button type="button" className="icon-btn ml-auto" aria-pressed={muted} onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'}>
            <Icon name={muted ? 'muted' : 'sound'} />
          </button>
        </div>
        <p className="max-h-44 overflow-y-auto text-[14.5px] leading-relaxed text-[var(--body)]">{result.answer}</p>
        {result.links?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {result.links.map((l) => (
              <ResultLink key={l.href} link={l} />
            ))}
          </div>
        )}
      </div>
      <button type="button" className="link self-start text-xs" onClick={reset}>
        Clear
      </button>
    </div>
  )
}

// The one place to ask: photo, the answer with its player, suggestions, and a mic or text input.
export default function AskCard({ ask, questions, onAsk, onReplayIntro }) {
  const card = useRef(null)
  const mic = useRef(null)
  const { hash } = useLocation()
  const [question, setQuestion] = useState('')
  const { state } = ask
  const answered = state === 'answer'
  const listening = state === 'listening'

  // Arriving from the dock mic on another page focuses the button. It never records by itself.
  useEffect(() => {
    if (hash !== '#ask') return
    mic.current?.focus({ preventScroll: true })
    mic.current?.scrollIntoView({ block: 'center' })
  }, [hash])

  // Bring the answer into view, which matters on a phone.
  useEffect(() => {
    if (answered) card.current?.scrollIntoView({ block: 'nearest' })
  }, [answered, ask.result])

  const submit = (e) => {
    e.preventDefault()
    if (!question.trim()) return
    onAsk(question.trim())
    setQuestion('')
  }

  return (
    <section ref={card} aria-label="Ask Abdulwahab" className="panel alt flex w-full min-w-0 scroll-mb-20 flex-col self-start overflow-hidden lg:col-start-2 lg:row-span-2 lg:row-start-1">
      {!answered && (
        <img
          src={profile.photo.src}
          alt={profile.photo.alt}
          width={profile.photo.width}
          height={profile.photo.height}
          fetchPriority="high"
          className="h-48 w-full object-cover object-[center_18%] sm:h-56"
        />
      )}
      <div className="flex items-center gap-3 border-b border-[var(--divider)] px-4 py-3">
        {answered && <img src={profile.photo.src} alt="" className="h-9 w-9 rounded-full border border-[var(--amber)] object-cover object-top" />}
        <div className="min-w-0">
          <p className="text-sm font-semibold">Ask Abdulwahab</p>
          <p className="mono truncate text-[11px] text-[var(--muted)]">{STATUS[state]}</p>
        </div>
        <button type="button" className="chip ml-auto shrink-0 whitespace-nowrap !text-[11px]" onClick={onReplayIntro}>
          Replay intro
        </button>
      </div>

      <div className="flex flex-col gap-3 p-4">
        {answered && <Answer ask={ask} />}
        {ask.chips && <p className="text-[13px] text-[var(--muted-2)]">The microphone isn’t available. Type your question or tap one below.</p>}
        <div className="scroller flex gap-1.5" role="group" aria-label="Questions you can tap">
          {questions.map((q) => (
            <button key={q} type="button" className="chip shrink-0 hover:border-[var(--amber)]" onClick={() => onAsk(q)}>
              {q}
            </button>
          ))}
        </div>
        <form onSubmit={submit} className="flex items-center gap-1.5 rounded-full border border-[var(--border-3)] bg-[var(--panel)] p-1 pl-4 focus-within:border-[var(--amber)]">
          <label htmlFor="question" className="sr-only">
            Type a question
          </label>
          <input
            id="question"
            className="min-w-0 flex-1 bg-transparent text-base outline-none"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Type a question…"
            maxLength={300}
            autoComplete="off"
          />
          {question.trim() && (
            <button type="submit" className="icon-btn" aria-label="Ask">
              <Icon name="send" />
            </button>
          )}
          <button
            ref={mic}
            id="ask"
            type="button"
            className="icon-btn solid relative !h-10 !w-10"
            onClick={ask.tap}
            disabled={state === 'thinking'}
            aria-label={listening ? 'Listening. Tap to stop' : 'Tap to ask the site by voice'}
          >
            {listening && <span className="ring-pulse" />}
            <Mic size={18} />
          </button>
        </form>
        <p className="text-[11px] leading-snug text-[var(--muted)]">{PRIVACY}</p>
        <p className="sr-only" aria-live="polite">
          {answered ? ask.result.answer : state === 'idle' ? '' : STATUS[state]}
        </p>
      </div>
    </section>
  )
}
