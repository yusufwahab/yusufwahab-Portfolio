import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

const WIDE = '(min-width: 768px)'
const subscribe = (notify) => {
  const query = window.matchMedia(WIDE)
  query.addEventListener('change', notify)
  return () => query.removeEventListener('change', notify)
}

// A list with a detail view. Wide screens show the detail beside the list;
// phones open it directly under the item that was tapped.
export default function Explorer({ items, getKey, renderItem, renderDetail, initialKey, onOpen }) {
  const wide = useSyncExternalStore(subscribe, () => window.matchMedia(WIDE).matches)
  const start = initialKey ? items.findIndex((item) => getKey(item) === initialKey) : -1
  const [index, setIndex] = useState(Math.max(start, 0))
  const [open, setOpen] = useState(true) // phones can close the open item
  const rows = useRef([])
  const root = useRef(null)

  // Arriving on a particular item: bring it into view.
  useEffect(() => {
    if (start >= 0) (wide ? root.current : rows.current[start])?.scrollIntoView({ block: 'start' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const select = (i) => {
    setOpen(wide || i !== index || !open)
    setIndex(i)
    if (i !== index || !open) onOpen?.(items[i])
    // Closing an item above can push this one off screen.
    if (!wide) requestAnimationFrame(() => rows.current[i]?.scrollIntoView({ block: 'nearest' }))
  }

  return (
    <div ref={root} className="flex scroll-mt-3 flex-col gap-4 py-4 md:flex-row md:items-start">
      <ul className="flex flex-col gap-1.5 md:w-[320px] md:shrink-0">
        {items.map((item, i) => {
          const current = i === index && (wide || open)
          return (
            <li key={getKey(item)} ref={(el) => (rows.current[i] = el)} className="scroll-mt-3">
              <button type="button" className="row-btn" aria-pressed={current} aria-expanded={wide ? undefined : current} onClick={() => select(i)}>
                <span className="flex min-w-0 flex-1 flex-col">{renderItem(item)}</span>
                <span aria-hidden="true" className={`mono text-[var(--muted)] transition-transform md:hidden ${current ? 'rotate-90' : ''}`}>
                  ›
                </span>
              </button>
              {!wide && current && <div className="pt-1.5">{renderDetail(item)}</div>}
            </li>
          )
        })}
      </ul>
      {wide && (
        <div className="sticky top-4 min-w-0 flex-1" aria-live="polite">
          {renderDetail(items[index])}
        </div>
      )}
    </div>
  )
}
