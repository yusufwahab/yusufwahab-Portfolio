import { Link, useLocation } from 'react-router-dom'
import Mic from '../ui/Mic'

const ITEMS = [
  ['/', 'Home'],
  ['/work', 'Work'],
  ['/about', 'About'],
  ['/lab', 'Lab'],
  ['/contact', 'Contact'],
]

const ASK = 'inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--amber)] px-3.5 text-sm font-semibold text-[var(--amber)] sm:ml-0.5 sm:px-4'

export default function Dock() {
  const { pathname } = useLocation()
  const current = pathname === '/' ? '/' : `/${pathname.split('/')[1]}`

  // On Home, "Tap to ask" is the voice button itself.
  const tapHome = () => {
    const button = document.getElementById('ask')
    button?.scrollIntoView({ block: 'center' })
    button?.click()
  }

  return (
    <div className="pointer-events-none sticky bottom-3 z-50 mt-8 mb-5 flex justify-center px-3 sm:bottom-5">
      <nav aria-label="Site" className="pointer-events-auto flex flex-wrap items-center justify-center gap-1 rounded-[28px] border border-[var(--border-2)] bg-[var(--panel-2)] p-1.5">
        {ITEMS.map(([to, label]) => (
          <Link
            key={to}
            to={to}
            aria-current={current === to ? 'page' : undefined}
            className={`inline-flex min-h-11 items-center rounded-full px-2.5 text-[13px] font-medium sm:px-[18px] sm:text-sm ${
              current === to ? 'bg-[var(--amber)] text-[var(--on-amber)]' : 'text-[#c2cad2] hover:text-[var(--strong)]'
            }`}
          >
            {label}
          </Link>
        ))}
        {pathname === '/' ? (
          <button type="button" onClick={tapHome} aria-label="Tap to ask the site by voice" className={ASK}>
            <Mic size={16} />
            <span className="hidden sm:inline">Tap to ask</span>
          </button>
        ) : (
          <Link to="/#ask" aria-label="Tap to ask the site by voice" className={ASK}>
            <Mic size={16} />
            <span className="hidden sm:inline">Tap to ask</span>
          </Link>
        )}
      </nav>
    </div>
  )
}
