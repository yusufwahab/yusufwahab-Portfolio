import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FILTERS, projects, statusOf } from '../data/projects'
import LogoTags from '../components/ui/LogoTag'

function Row({ project }) {
  const status = statusOf(project)
  return (
    <Link
      to={`/work/${project.slug}`}
      className="flex flex-wrap items-center gap-4 border-t border-[var(--border)] px-1 py-[18px] hover:bg-[var(--panel)]"
    >
      <span className="mono flex flex-[0_0_150px] items-center gap-2 text-xs tracking-[0.08em] uppercase" style={{ color: status.color }}>
        <span className="h-2 w-2 rounded-full" style={{ background: status.color }} />
        {status.label}
      </span>
      <span className="flex flex-[1_1_200px] items-center gap-3 text-2xl font-semibold">
        <img
          src={project.cover.src}
          alt={project.cover.alt}
          width={project.cover.width ?? 1600}
          height={project.cover.height ?? 900}
          loading="lazy"
          decoding="async"
          className="h-10 w-16 shrink-0 rounded-md border border-[var(--border)] object-cover object-top"
        />
        {project.name}
      </span>
      <span className="flex flex-[2_1_320px] flex-col gap-2 text-[15px] leading-normal text-[var(--soft)]">
        {project.what}
        <LogoTags names={project.stackTags.slice(0, 4)} size={14} />
      </span>
      <span className="mono flex-[1_1_180px] text-[12.5px] leading-normal text-[var(--amber)]">{project.proof} →</span>
    </Link>
  )
}

export default function Work() {
  const [filter, setFilter] = useState('All')
  const matching = projects.filter((p) => filter === 'All' || p.tags.includes(filter))
  const rows = matching.filter((p) => !p.earlier)
  const earlier = matching.filter((p) => p.earlier)

  return (
    <div className="wrap">
      <div className="flex flex-col gap-4 pt-11 pb-2">
        <p className="kicker">Service map</p>
        <h1 className="title max-w-[820px]">Everything I have shipped, and what is running.</h1>
        <p className="max-w-[640px] text-[17px] text-[var(--soft)]">
          Filter by what it does. Open any row for the case file: what it is, how it is built, and what it proves.
        </p>
        <div className="flex flex-wrap gap-2 pt-1.5" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button key={f} type="button" className="pick" aria-pressed={f === filter} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-4">
        <div className="mono hidden flex-wrap gap-4 px-1 pb-2.5 text-[11.5px] tracking-[0.12em] text-[var(--muted)] md:flex" aria-hidden="true">
          <span className="flex-[0_0_150px]">STATUS</span>
          <span className="flex-[1_1_200px]">SERVICE</span>
          <span className="flex-[2_1_320px]">WHAT IT DOES</span>
          <span className="flex-[1_1_180px]">PROOF</span>
        </div>
        {rows.map((p) => (
          <Row key={p.slug} project={p} />
        ))}
        <div className="border-t border-[var(--border)]" />
      </div>

      {earlier.length > 0 && (
        <details className="mt-6">
          <summary className="mono cursor-pointer py-2 text-xs tracking-[0.12em] text-[var(--muted)] uppercase">
            Earlier work ({earlier.length})
          </summary>
          {earlier.map((p) => (
            <Row key={p.slug} project={p} />
          ))}
        </details>
      )}

      <div className="flex justify-end pt-7">
        <Link to="/contact" className="link text-[15px] font-semibold">
          Have a service that needs building? Open a ticket →
        </Link>
      </div>
    </div>
  )
}
