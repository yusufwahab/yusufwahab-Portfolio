import icons from '../../data/social-icons.json'
import { socials } from '../../data/socials'

export function SocialIcon({ name, size = 16 }) {
  const icon = icons[name]
  return (
    <svg viewBox={icon.box} width={size} height={size} fill="currentColor" aria-hidden="true" className="shrink-0">
      <path d={icon.d} />
    </svg>
  )
}

export default function Socials({ className = '' }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {socials.map((s) => (
        <li key={s.icon}>
          <a href={s.href} aria-label={s.label} title={s.label} className="icon-btn" {...(s.external ? { target: '_blank', rel: 'noopener' } : {})}>
            <SocialIcon name={s.icon} />
          </a>
        </li>
      ))}
    </ul>
  )
}
