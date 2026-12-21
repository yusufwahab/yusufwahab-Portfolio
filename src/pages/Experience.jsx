import { useState } from 'react'
import AboutTabs from '../components/ui/AboutTabs'
import LogoChip from '../components/ui/LogoChip'
import { experience } from '../data/profile'

export default function Experience() {
  const [index, setIndex] = useState(0)
  const job = experience[index]
  const go = (d) => setIndex((i) => (i + d + experience.length) % experience.length)

  return (
    <>
      <AboutTabs />
      <div className="wrap">
        <div className="flex flex-col gap-3 pt-9 pb-2">
          <p className="kicker">Experience · commit history</p>
          <h1 className="title sm">Six roles, from tutoring to founding.</h1>
        </div>
        <div className="flex flex-col items-stretch gap-6 py-4 md:flex-row">
          <div className="flex flex-col gap-2 md:w-[380px] md:shrink-0">
            {experience.map((j, i) => (
              <button key={j.org} type="button" className="pick row" aria-pressed={i === index} onClick={() => setIndex(i)}>
                <span className="sub mono text-[11.5px] tracking-[0.08em] uppercase">{j.when}</span>
                <span className="text-lg font-semibold">{j.org}</span>
                <span className="sub text-[13.5px]">{j.role}</span>
              </button>
            ))}
          </div>
          <article className="panel flex min-w-0 flex-1 flex-col gap-4 p-6 md:p-8" aria-live="polite">
            <p className="mono flex flex-wrap gap-2.5 text-xs tracking-[0.1em] uppercase">
              <span className="text-[var(--amber)]">{job.when}</span>
              <span className="text-[var(--muted)]">·</span>
              <span className="text-[var(--muted-2)]">{job.kind}</span>
            </p>
            <LogoChip logo={job.logo} />
            <h2 className="text-[34px] leading-tight font-semibold">{job.org}</h2>
            <p className="text-lg text-[var(--body)]">{job.role}</p>
            <ul className="flex flex-col gap-3 border-t border-[var(--border)] pt-4">
              {job.points.map((p) => (
                <li key={p} className="text-[var(--body)]">
                  <span className="mono text-[var(--amber)]">→</span> {p}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex gap-3 pt-3">
              <button type="button" className="btn !min-h-11" onClick={() => go(-1)}>
                ← Newer
              </button>
              <button type="button" className="btn !min-h-11" onClick={() => go(1)}>
                Older →
              </button>
            </div>
          </article>
        </div>
      </div>
    </>
  )
}
