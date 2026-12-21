import paths from '../../data/logos.json'

// Stack names used in project data that differ from the logo file's keys.
const ALIAS = {
  React: 'React 18/19',
  'React 18': 'React 18/19',
  'React 19': 'React 18/19',
  'React.js': 'React 18/19',
  'React Router 7': 'React Router',
  'react-leaflet': 'react-leaflet / Leaflet',
  Modal: 'Modal (model serving)',
  Bedrock: 'Amazon Bedrock (Claude Haiku)',
}

const monogram = (name) => {
  const w = name.replace(/[^A-Za-z0-9 ]/g, ' ').split(' ').filter(Boolean)
  return (w.length > 1 ? w[0][0] + w[1][0] : w[0].slice(0, 2)).toUpperCase()
}

export function Logo({ name, size = 20 }) {
  const d = paths[ALIAS[name] ?? name]
  if (d) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className="shrink-0">
        <path d={d} fill="currentColor" />
      </svg>
    )
  }
  return (
    <span
      aria-hidden="true"
      className="monogram mono inline-flex shrink-0 items-center justify-center rounded-[5px] bg-[var(--border)] font-medium text-[var(--amber)]"
      style={{ width: size, height: size, fontSize: size * 0.48 }}
    >
      {monogram(name)}
    </span>
  )
}

export default function LogoTags({ names, size = 18, className = '' }) {
  if (!names?.length) return null
  return (
    <span className={`flex flex-wrap gap-1.5 ${className}`}>
      {names.map((n) => (
        <span key={n} className="tag">
          <Logo name={n} size={size} />
          {n}
        </span>
      ))}
    </span>
  )
}
