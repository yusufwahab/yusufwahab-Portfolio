import { useEffect, useState } from 'react'
import { track } from '../../lib/analytics'

const COLOURS = { light: '#faf8f4', dark: '#0a0c0f' }
const SYSTEM_LIGHT = '(prefers-color-scheme: light)'

function apply(theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLOURS[theme])
}

const saved = () => {
  try {
    return localStorage.getItem('theme')
  } catch {
    return null
  }
}

// The first theme is set by the script in index.html. This button changes and remembers it.
export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')

  // Until the visitor chooses, follow their system setting as it changes.
  useEffect(() => {
    const query = window.matchMedia(SYSTEM_LIGHT)
    const follow = () => {
      if (saved()) return
      const next = query.matches ? 'light' : 'dark'
      apply(next)
      setTheme(next)
    }
    query.addEventListener('change', follow)
    return () => query.removeEventListener('change', follow)
  }, [])

  const toggle = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    apply(next)
    setTheme(next)
    track('theme', { to: next })
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Private browsing: the choice lasts for this visit only.
    }
  }

  // Names the mode the button switches to.
  const label = theme === 'light' ? 'Dark mode' : 'Light mode'

  return (
    <button type="button" className="chip shrink-0 gap-1.5 whitespace-nowrap hover:border-[var(--amber)]" onClick={toggle}>
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        {theme === 'light' ? (
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        )}
      </svg>
      {label}
    </button>
  )
}
