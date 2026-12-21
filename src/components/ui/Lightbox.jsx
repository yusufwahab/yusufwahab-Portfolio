import { useEffect, useRef, useState } from 'react'

// Full-screen photo viewer. A modal <dialog> traps focus and closes on Escape by itself.
export default function Lightbox({ photos, start = 0, onClose }) {
  const dialog = useRef(null)
  const touch = useRef(null)
  const [i, setI] = useState(start)
  const many = photos.length > 1
  const step = (by) => setI((n) => (n + by + photos.length) % photos.length)

  useEffect(() => {
    const el = dialog.current
    if (!el.open) el.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <dialog
      ref={dialog}
      aria-label="Photo viewer"
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1)
        if (e.key === 'ArrowLeft') step(-1)
      }}
      onClick={(e) => e.target === e.currentTarget && dialog.current.close()}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const moved = e.changedTouches[0].clientX - touch.current
        if (many && Math.abs(moved) > 50) step(moved < 0 ? 1 : -1)
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none flex-col items-center justify-center gap-3 border-0 bg-black/95 p-3 text-white backdrop:bg-black/80 open:flex"
    >
      <button type="button" onClick={() => dialog.current.close()} aria-label="Close" className="absolute top-3 right-3 h-11 w-11 rounded-full border border-white/30 text-2xl leading-none">
        ×
      </button>
      <img src={photos[i].src} alt={photos[i].alt} width={photos[i].width} height={photos[i].height} className="h-auto max-h-[78dvh] w-auto max-w-full rounded-lg object-contain" />
      <p className="max-w-[640px] text-center text-sm">{photos[i].alt}</p>
      {many && (
        <div className="flex items-center gap-4">
          <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="h-11 w-11 rounded-full border border-white/30 text-xl">
            ‹
          </button>
          <span className="mono min-w-14 text-center text-sm" aria-live="polite">
            {i + 1} / {photos.length}
          </span>
          <button type="button" onClick={() => step(1)} aria-label="Next photo" className="h-11 w-11 rounded-full border border-white/30 text-xl">
            ›
          </button>
        </div>
      )}
    </dialog>
  )
}
