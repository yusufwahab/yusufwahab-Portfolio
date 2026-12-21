import { useState } from 'react'
import { Link } from 'react-router-dom'
import AboutTabs from '../components/ui/AboutTabs'
import LogoTags from '../components/ui/LogoTag'
import { layers } from '../data/skills'

export default function Stack() {
  const [index, setIndex] = useState(0)
  const layer = layers[index]

  return (
    <>
      <AboutTabs />
      <div className="wrap">
        <div className="flex flex-col gap-3 pt-9 pb-2">
          <p className="kicker">Stack · inspect a layer</p>
          <h1 className="title sm">Seven layers. One engineer across all of them.</h1>
        </div>
        <div className="flex flex-col items-stretch gap-6 py-4 md:flex-row">
          <div className="flex flex-col gap-2 md:w-[300px] md:shrink-0">
            {layers.map((l, i) => (
              <button key={l.name} type="button" className="pick flex !min-h-[50px] items-center justify-between !rounded-[10px]" aria-pressed={i === index} onClick={() => setIndex(i)}>
                <span>{l.name}</span>
                <span className="mono text-xs">{l.tools.length}</span>
              </button>
            ))}
          </div>
          <div className="min-w-0 flex-1 rounded-[14px] border border-[var(--border)] bg-[var(--deep)] p-6" aria-live="polite">
            <p className="mono mb-4 text-sm text-[var(--amber)]">abdulwahab@lagos:~$ ls {layer.dir}/</p>
            <LogoTags names={layer.tools} size={20} className="!gap-2.5" />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="text-[13px] text-[var(--muted)]">Logos from the open Simple Icons set. Tools without one get a monogram.</span>
          <Link to="/work" className="link text-[15px] font-semibold">
            See it in the work →
          </Link>
        </div>
      </div>
    </>
  )
}
