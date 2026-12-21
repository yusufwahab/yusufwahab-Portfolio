import { Link } from 'react-router-dom'
import Socials from '../ui/Socials'
import { profile } from '../../data/profile'

const LINKS = [
  ['/work', 'Work'],
  ['/about', 'About'],
  ['/lab', 'Lab'],
  ['/contact', 'Contact'],
]

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-[var(--divider)]">
      <div className="wrap flex flex-col items-center gap-5 py-7 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p className="font-semibold">{profile.name}</p>
          <p className="mono text-xs text-[var(--muted)]">
            {profile.role} · {profile.location}
          </p>
        </div>
        <nav aria-label="Footer" className="flex gap-5 text-sm text-[var(--soft)]">
          {LINKS.map(([to, label]) => (
            <Link key={to} to={to} className="hover:text-[var(--amber)]">
              {label}
            </Link>
          ))}
          <a href={profile.resumeUrl} target="_blank" rel="noopener" className="hover:text-[var(--amber)]">
            CV
          </a>
        </nav>
        <Socials />
      </div>
    </footer>
  )
}
