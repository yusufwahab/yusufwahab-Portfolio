import { useState } from 'react'
import AboutTabs from '../components/ui/AboutTabs'
import { also, awards, moments } from '../data/wins'
import { profile } from '../data/profile'

export default function Wins() {
  const [{ award, photo }, setState] = useState({ award: 0, photo: 0 })
  const win = awards[award]
  const current = win.photos[photo]

  return (
    <>
      <AboutTabs />
      <div className="wrap">
        <div className="flex flex-col gap-3 pt-9 pb-2">
          <p className="kicker">Trophy case · {profile.wins}× hackathon winner</p>
          <h1 className="title sm">Podiums, with the photos to prove it.</h1>
        </div>

        <div className="flex flex-col items-stretch gap-6 py-4 md:flex-row">
          <div className="flex flex-col gap-2 md:w-[360px] md:shrink-0">
            {awards.map((w, i) => (
              <button key={w.title} type="button" className="pick row" aria-pressed={i === award} onClick={() => setState({ award: i, photo: 0 })}>
                <span className="sub mono text-[11.5px] tracking-[0.1em] uppercase">{w.when}</span>
                <span className="text-lg font-semibold">{w.title}</span>
                <span className="sub text-[13.5px]">{w.rank}</span>
              </button>
            ))}
          </div>
          <article className="panel flex min-w-0 flex-1 flex-wrap overflow-hidden" aria-live="polite">
            <div className="flex min-h-[420px] min-w-0 flex-[1_1_280px] flex-col items-center justify-center gap-3 bg-[var(--deep)] p-3">
              <img src={current.src} alt={current.alt} width={current.width} height={current.height} loading="lazy" decoding="async" className="h-auto max-h-[480px] w-auto max-w-full object-contain" />
              {win.photos.length > 1 && (
                <div className="flex gap-2">
                  {win.photos.map((p, i) => (
                    <button
                      key={p.src}
                      type="button"
                      aria-label={`Photo ${i + 1} of ${win.photos.length}: ${p.alt}`}
                      aria-pressed={i === photo}
                      onClick={() => setState({ award, photo: i })}
                      className={`overflow-hidden rounded-md border-2 ${i === photo ? 'border-[var(--amber)]' : 'border-transparent'}`}
                    >
                      <img src={p.src} alt="" width={p.width} height={p.height} loading="lazy" className="h-12 w-16 object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="flex min-w-0 flex-[1_1_260px] flex-col justify-center gap-3 p-7">
              <p className="mono text-xs tracking-[0.12em] text-[var(--amber)] uppercase">{win.when}</p>
              <h2 className="text-[28px] leading-tight font-semibold">{win.title}</h2>
              <p className="font-medium">{win.rank}</p>
              <p className="text-[15px] text-[var(--soft)]">{win.body}</p>
            </div>
          </article>
        </div>

        <ul className="flex flex-wrap items-center gap-2.5 py-2">
          <li className="mono text-[12.5px] text-[var(--muted)]">ALSO ·</li>
          {also.map((a) => (
            <li key={a} className="chip">
              {a}
            </li>
          ))}
        </ul>

        <section className="flex flex-col gap-3.5 pt-6">
          <h2 className="kicker muted">Moments</h2>
          <div className="flex flex-wrap gap-4">
            {moments.map((m) => (
              <figure key={m.src} className="panel min-w-0 flex-[1_1_220px] overflow-hidden">
                <img src={m.src} alt={m.alt} width={m.width} height={m.height} loading="lazy" decoding="async" className="h-60 w-full object-cover object-[center_30%]" />
                <figcaption className="px-3.5 py-3 text-[13.5px] text-[var(--soft)]">{m.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
