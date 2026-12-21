import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import AboutTabs from '../components/ui/AboutTabs'
import Explorer from '../components/ui/Explorer'
import Lightbox from '../components/ui/Lightbox'
import LogoChip from '../components/ui/LogoChip'
import PageHeader from '../components/ui/PageHeader'
import { also, awards, moments } from '../data/wins'
import { profile } from '../data/profile'
import { track } from '../lib/analytics'

function Award({ win }) {
  const [photo, setPhoto] = useState(0)
  const [viewing, setViewing] = useState(false)
  const current = win.photos[photo] ?? win.photos[0]
  return (
    <article className="panel flex flex-col overflow-hidden lg:flex-row">
      <div className="flex flex-col items-center justify-center gap-2 bg-[var(--deep)] p-3 lg:w-1/2">
        <button type="button" onClick={() => {
          setViewing(true)
          track('photo-viewer', { card: win.id })
        }} aria-label={`View full screen: ${current.alt}`} className={`cursor-zoom-in ${win.cover ? 'w-full' : ''}`}>
          <img
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            loading="lazy"
            decoding="async"
            className={
              win.cover
                ? `aspect-[4/3] h-auto w-full rounded-lg object-cover ${photo === 0 ? (win.focus ?? '') : ''}`
                : 'h-auto max-h-72 w-auto max-w-full rounded-lg object-contain lg:max-h-[400px]'
            }
          />
        </button>
        {win.photos.length > 1 && (
          <div className="flex flex-wrap justify-center gap-2">
            {win.photos.map((p, i) => (
              <button
                key={p.src}
                type="button"
                aria-label={`Photo ${i + 1} of ${win.photos.length}: ${p.alt}`}
                aria-pressed={i === photo}
                onClick={() => setPhoto(i)}
                className={`overflow-hidden rounded-md border-2 ${i === photo ? 'border-[var(--amber)]' : 'border-transparent'}`}
              >
                <img src={p.src} alt="" width={p.width} height={p.height} loading="lazy" className="h-10 w-14 object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 p-4 md:p-6">
        {(win.label || win.when) && <p className="mono text-[11px] tracking-[0.12em] text-[var(--amber)] uppercase">{win.label ?? win.when}</p>}
        <h2 className="text-xl leading-tight font-semibold md:text-2xl">{win.title}</h2>
        {!win.label && <p className="text-sm font-medium">{win.rank}</p>}
        <p className="text-sm text-[var(--soft)]">{win.body}</p>
        {win.note && <p className="mono text-[11px] text-[var(--muted)]">{win.note}</p>}
        {win.badge && <LogoChip logo={win.badge} size="h-7" />}
        {win.link && (
          <Link to={win.link[1]} className="link w-fit text-sm font-semibold">
            {win.link[0]} →
          </Link>
        )}
      </div>
      {viewing && <Lightbox photos={win.photos} start={photo} onClose={() => setViewing(false)} />}
    </article>
  )
}

export default function Wins() {
  // #tmo and friends open that card
  const { hash, key } = useLocation()
  const jump = hash.slice(1)

  return (
    <>
      <AboutTabs />
      <div className="wrap">
        <PageHeader kicker={`Trophy case · ${profile.wins}× hackathon winner`} title="Hackathons and awards, with the photos to prove it." />
        <Explorer
          key={jump ? key : 'list'}
          initialKey={jump}
          onOpen={(w) => track('trophy-card', { card: w.id })}
          items={awards}
          getKey={(w) => w.id}
          renderItem={(w) => (
            <>
              <span className="text-[15px] font-semibold">{w.title}</span>
              <span className="text-[12.5px] text-[var(--muted-2)]">{w.rank}</span>
              {w.when && <span className="mono text-[10.5px] text-[var(--muted)] uppercase">{w.when}</span>}
            </>
          )}
          renderDetail={(win) => <Award key={win.title} win={win} />}
        />

        <section className="flex flex-col gap-3 py-3">
          <h2 className="kicker muted">Also</h2>
          <ul className="flex flex-wrap gap-1.5">
            {also.map(([text, to]) => (
              <li key={text} className="flex">
                {to ? (
                  <Link to={to} className="chip amber underline underline-offset-2">
                    {text}
                  </Link>
                ) : (
                  <span className="chip">{text}</span>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-3 pt-4">
          <h2 className="kicker muted">Moments</h2>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {moments.map((m) => (
              <figure key={m.src} className="panel overflow-hidden">
                <img src={m.src} alt={m.alt} width={m.width} height={m.height} loading="lazy" decoding="async" className="h-32 w-full object-cover object-[center_30%] md:h-44" />
                <figcaption className="px-3 py-2 text-xs text-[var(--soft)]">{m.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
