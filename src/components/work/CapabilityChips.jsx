export default function CapabilityChips({ capabilities = [], className = '' }) {
  if (!capabilities.length) return null
  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`}>
      {capabilities.map((c) => (
        <span
          key={c}
          className="border border-[var(--accent)]/40 px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-widest text-[var(--accent)]"
        >
          {c}
        </span>
      ))}
    </div>
  )
}
