import { Link, useLocation } from 'react-router-dom'
import Mic from '../ui/Mic'

const ITEMS = [
  ['/', 'Home'],
  ['/work', 'Work'],
  ['/about', 'About'],
  ['/lab', 'Lab'],
  ['/contact', 'Contact'],
]

const ASK = 'ml-0.5 inline-flex h-9 min-w-9 items-center justify-center gap-1.5 rounded-full bg-[var(--amber)] text-[13px] font-semibold text-[var(--on-amber)] sm:px-3.5'

export default function Dock() {
  const { pathname } = useLocation()
  const current = pathname === '/' ? '/' : `/${pathname.split('/')[1]}`

  // On Home, the dock mic presses the mic in the ask card.
  const tapHome = () => {
    const button = document.getElementById('ask')
    button?.scrollIntoView({ block: 'center' })
    button?.click()
  }

  const inner = (
    <>
      <Mic size={15} />
      <span className="hidden sm:inline">Ask</span>
    </>
  )

  return (
    <div className="pointer-events-none sticky bottom-3 z-50 mt-4 mb-3 flex justify-center px-3">
      <nav aria-label="Site" className="pointer-events-auto flex items-center gap-0.5 rounded-full border border-[var(--border-2)] bg-[var(--panel-2)]/90 p-1 shadow-lg shadow-black/40 backdrop-blur">
        {ITEMS.map(([to, label]) => (
          <Link
            key={to}
            to={to}
            aria-current={current === to ? 'page' : undefined}
            className={`inline-flex h-9 items-center rounded-full px-2.5 text-xs font-medium sm:px-4 sm:text-[13px] ${
              current === to ? 'bg-[var(--border)] text-[var(--amber)]' : 'text-[#c2cad2] hover:text-[var(--strong)]'
            }`}
          >
            {label}
          </Link>
        ))}
        {pathname === '/' ? (
          <button type="button" onClick={tapHome} aria-label="Tap to ask the site by voice" className={ASK}>
            {inner}
          </button>
        ) : (
          <Link to="/#ask" aria-label="Tap to ask the site by voice" className={ASK}>
            {inner}
          </Link>
        )}
      </nav>
    </div>
  )
}
