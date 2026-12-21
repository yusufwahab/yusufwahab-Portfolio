import { Link } from 'react-router-dom'
import AboutTabs from '../components/ui/AboutTabs'
import Explorer from '../components/ui/Explorer'
import LogoTags from '../components/ui/LogoTag'
import PageHeader from '../components/ui/PageHeader'
import { layers } from '../data/skills'

export default function Stack() {
  return (
    <>
      <AboutTabs />
      <div className="wrap">
        <PageHeader kicker="Stack · inspect a layer" title="Seven layers. One engineer across all of them." />
        <Explorer
          items={layers}
          getKey={(l) => l.name}
          renderItem={(l) => (
            <span className="flex items-center justify-between gap-2">
              <span className="text-sm font-medium">{l.name}</span>
              <span className="mono text-xs text-[var(--muted)]">{l.tools.length}</span>
            </span>
          )}
          renderDetail={(layer) => (
            <div className="terminal rounded-xl border border-[var(--border)] bg-[var(--deep)] p-4 md:p-5">
              <p className="mono mb-3 text-xs break-all text-[var(--amber)]">abdulwahab@lagos:~$ ls {layer.dir}/</p>
              <LogoTags names={layer.tools} size={16} />
            </div>
          )}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-[var(--muted)]">Logos from the open Simple Icons set. Tools without one get a monogram.</span>
          <Link to="/work" className="link text-sm font-semibold">
            See it in the work →
          </Link>
        </div>
      </div>
    </>
  )
}
