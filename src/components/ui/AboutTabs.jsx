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
      <nav aria-label="About sections" className="wrap grid grid-cols-4 !px-2 sm:flex sm:gap-1 sm:!px-5 md:!px-12">
        {TABS.map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `inline-flex min-h-10 items-center justify-center border-b-2 text-xs whitespace-nowrap sm:px-4 sm:text-[13px] ${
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
