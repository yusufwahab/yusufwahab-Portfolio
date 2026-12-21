import { useState } from 'react'
import { track } from '../lib/analytics'
import { Link } from 'react-router-dom'
import { FILTERS, projects, statusOf } from '../data/projects'
import LogoTags from '../components/ui/LogoTag'
import PageHeader from '../components/ui/PageHeader'

const GRID = 'grid gap-2.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3'

// A thumbnail row on phones, a card from tablet up.
function Card({ project }) {
  const status = statusOf(project)
  return (
    <Link to={`/work/${project.slug}`} className="panel card-link flex gap-3 overflow-hidden !rounded-xl p-2.5 sm:flex-col sm:gap-0 sm:p-0">
      <img
        src={project.cover.src}
        alt={project.cover.alt}
        width={project.cover.width ?? 1600}
        height={project.cover.height ?? 900}
        loading="lazy"
        decoding="async"
        className="cover h-16 w-20 shrink-0 rounded-lg object-cover object-top sm:h-32 sm:w-full sm:rounded-none"
      />
      <span className="flex min-w-0 flex-1 flex-col gap-1.5 sm:p-3.5">
        <span className="flex items-center justify-between gap-2">
          <span className="text-[15px] font-semibold sm:text-base">{project.name}</span>
          <span className="mono flex shrink-0 items-center gap-1.5 text-[10px] tracking-[0.08em] uppercase" style={{ color: status.color }}>
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: status.color }} />
            {status.label}
          </span>
        </span>
        <span className="line-clamp-2 text-[12.5px] leading-snug text-[var(--soft)]">{project.what}</span>
        <LogoTags names={project.stackTags.slice(0, 3)} size={12} className="hidden sm:flex" />
        <span className="mono mt-auto pt-1 text-[11px] leading-snug text-[var(--amber)]">{project.proof} →</span>
      </span>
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
      <PageHeader kicker="Service map" title="Selected projects, and the problems they solve.">
        <p className="max-w-[640px] text-sm text-[var(--soft)]">Filter by what it does. Open any card for the case file.</p>
        <div className="scroller flex gap-1.5 pt-1.5" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button key={f} type="button" className="pick shrink-0" aria-pressed={f === filter} onClick={() => {
              setFilter(f)
              track('work-filter', { filter: f })
            }}>
              {f}
            </button>
          ))}
        </div>
      </PageHeader>

      <div className={`${GRID} pt-4`}>
        {rows.map((p) => (
          <Card key={p.slug} project={p} />
        ))}
      </div>

      {earlier.length > 0 && (
        <details className="mt-5">
          <summary className="mono cursor-pointer py-2 text-xs tracking-[0.12em] text-[var(--muted)] uppercase">
            Earlier work ({earlier.length})
          </summary>
          <div className={`${GRID} pt-2`}>
            {earlier.map((p) => (
              <Card key={p.slug} project={p} />
            ))}
          </div>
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
