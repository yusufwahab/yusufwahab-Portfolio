// Logos supplied by the owner have light or solid backgrounds, so on the dark
// theme they sit on a small rounded white chip. They are never recoloured.
export default function LogoChip({ logo, className = '' }) {
  if (!logo) return null
  return (
    <span className={`inline-flex items-center justify-center rounded-md bg-white p-1.5 ${className}`}>
      <img src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className="h-8 w-auto" />
    </span>
  )
}
