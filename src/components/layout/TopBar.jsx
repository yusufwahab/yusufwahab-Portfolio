import { Fragment } from 'react'
import { Link, useLocation } from 'react-router-dom'
import ThemeToggle from '../ui/ThemeToggle'

const NAV = [
  ['/work', 'Work'],
  ['/about', 'About'],
  ['/lab', 'Lab'],
  ['/contact', 'Contact'],
]
const LABELS = { wins: 'trophy-case' }

// Breadcrumb styled like a terminal prompt; every segment is a real link.
export default function TopBar() {
  const { pathname } = useLocation()
  const parts = pathname.split('/').filter(Boolean)

  return (
    <header className="terminal border-b border-[var(--divider)] bg-[var(--bg)]">
      <div className="wrap flex flex-wrap items-center justify-between gap-3 py-3.5">
        <nav aria-label="Breadcrumb" className="mono text-sm break-all">
          <Link to="/" className="text-[var(--amber)]">
            abdulwahab@lagos
          </Link>
          <span className="text-[var(--muted)]">:~</span>
          {parts.map((part, i) => (
            <Fragment key={part}>
              <span className="text-[var(--muted)]">/</span>
              <Link
                to={`/${parts.slice(0, i + 1).join('/')}`}
                aria-current={i === parts.length - 1 ? 'page' : undefined}
                className="hover:text-[var(--amber)]"
              >
                {LABELS[part] ?? part}
              </Link>
            </Fragment>
          ))}
          <span className="text-[var(--muted)]">$</span>
          {!parts.length && ' systems'}
        </nav>
        {!parts.length && (
          <nav aria-label="Primary" className="mono hidden gap-7 text-xs tracking-[0.12em] uppercase md:flex">
            {NAV.map(([to, label]) => (
              <Link key={to} to={to} className="text-[var(--nav)] hover:text-[var(--amber)]">
                {label}
              </Link>
            ))}
          </nav>
        )}
        <div className="flex w-full items-center justify-between gap-3 sm:w-auto">
          <span className="mono flex items-center gap-2 text-xs text-[var(--muted-2)]">
            <span className="h-2 w-2 rounded-full bg-[var(--green)]" />
            Available for work
          </span>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
