// Logos have light or solid backgrounds, so they sit on a small white chip. Never recoloured.
export default function LogoChip({ logo, className = '', size = 'h-8' }) {
  if (!logo) return null
  return (
    <span className={`inline-flex w-fit items-center justify-center rounded-lg border border-[var(--border)] bg-white p-1.5 ${className}`}>
      <img src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className={`${size} w-auto`} />
    </span>
  )
}
