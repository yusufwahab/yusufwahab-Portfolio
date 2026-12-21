import { useEffect, useRef, useState } from 'react'
import * as player from '../lib/player'
import { track } from '../lib/analytics'
import { intro } from '../data/intro'
import { profile } from '../data/profile'
import Mic from './ui/Mic'

// The welcome screen: tap to hear the recorded intro, then ask something or explore.
export default function Welcome({ questions, onClose, onAsk, onVoice }) {
  const dialog = useRef(null)
  const [phase, setPhase] = useState('gate') // gate | playing | done
  const [time, setTime] = useState(0)

  useEffect(() => {
    const el = dialog.current
    if (!el.open) el.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    if (phase !== 'playing') return
    const tick = setInterval(() => setTime(player.time()), 100)
    return () => clearInterval(tick)
  }, [phase])

  const start = () => {
    track('intro-played')
    setPhase('playing')
    setTime(0)
    player.play([intro.audio], (playing) => !playing && setPhase('done'))
  }

  // Stops the intro. Not done on unmount, which would also cut off an answer chosen from this screen.
  const close = () => {
    player.stop()
    onClose()
  }

  const line = intro.lines.findLast((l) => time >= l.at) ?? intro.lines[0]

  return (
    <dialog
      ref={dialog}
      aria-labelledby="welcome-title"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      className="welcome"
    >
      <div className="flex min-h-full flex-col items-center justify-center gap-6 px-5 py-10 text-center" onClick={phase === 'gate' ? start : undefined}>
        <span className="relative inline-flex">
          {phase === 'playing' && <span className="ring-pulse" />}
          <img src={profile.photo.src} alt={profile.photo.alt} width={160} height={160} className="h-40 w-40 rounded-full border-2 border-[var(--amber)] object-cover object-top" />
        </span>

        <h1 id="welcome-title" className="title max-w-[720px]">
          Welcome to Abdulwahab&apos;s <span className="mono text-[var(--amber)]">Terminal</span>
        </h1>

        {phase === 'gate' && (
          <>
            <button type="button" className="btn primary" autoFocus>
              Tap anywhere to hear my intro
            </button>
            <p className="mono text-xs text-[var(--muted)]">SOUND ON · {intro.seconds} SECONDS</p>
          </>
        )}

        {phase === 'playing' && (
          <>
            <p className="min-h-24 max-w-[620px] text-lg text-[var(--soft)]">{line.text}</p>
            <ul className="flex flex-wrap justify-center gap-2" aria-label="Products">
              {intro.products.map((p) => (
                <li key={p.name} className={`chip ${time >= p.at ? 'amber' : 'opacity-40'}`}>
                  {p.name}
                </li>
              ))}
            </ul>
          </>
        )}

        {phase === 'done' && (
          <>
            <p className="text-lg text-[var(--soft)]">What would you like to know?</p>
            <div className="flex max-w-[620px] flex-wrap justify-center gap-2">
              {questions.map((q) => (
                <button key={q} type="button" className="pick" onClick={() => onAsk(q)}>
                  {q}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <button type="button" className="btn ask" onClick={onVoice}>
                <Mic size={20} />
                Ask by voice
              </button>
              <button type="button" className="btn" onClick={start}>
                Play intro again
              </button>
            </div>
          </>
        )}

        <button
          type="button"
          className="link min-h-11"
          onClick={(e) => {
            e.stopPropagation()
            close()
          }}
        >
          {phase === 'gate' ? 'Enter without sound' : phase === 'playing' ? 'Skip intro →' : 'Explore the site →'}
        </button>
      </div>
    </dialog>
  )
}
