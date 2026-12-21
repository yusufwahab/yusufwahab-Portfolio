import { NavLink } from 'react-router-dom'

const TABS = [
  ['/about', 'README'],
  ['/about/stack', 'Stack'],
  ['/about/experience', 'Experience'],
  ['/about/wins', 'Trophy case'],
]

export default function AboutTabs() {
  return (
    <div className="border-b border-[var(--divider)]">
      <nav aria-label="About sections" className="wrap flex gap-1 overflow-x-auto">
        {TABS.map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `inline-flex min-h-12 shrink-0 items-center border-b-2 px-4 text-sm ${
                isActive ? 'border-[var(--amber)] font-semibold text-[var(--amber)]' : 'border-transparent font-medium text-[var(--soft)]'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
