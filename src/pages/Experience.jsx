import AboutTabs from '../components/ui/AboutTabs'
import Explorer from '../components/ui/Explorer'
import LogoChip from '../components/ui/LogoChip'
import PageHeader from '../components/ui/PageHeader'
import { experience } from '../data/profile'

export default function Experience() {
  return (
    <>
      <AboutTabs />
      <div className="wrap">
        <PageHeader kicker="Experience · commit history" title="Six roles, from tutoring to founding." />
        <Explorer
          items={experience}
          getKey={(j) => j.org}
          renderItem={(j) => (
            <>
              <span className="flex items-baseline justify-between gap-2">
                <span className="text-[15px] font-semibold">{j.org}</span>
                <span className="mono text-[10.5px] whitespace-nowrap text-[var(--muted)] uppercase">{j.when}</span>
              </span>
              <span className="text-[12.5px] text-[var(--muted-2)]">{j.role}</span>
            </>
          )}
          renderDetail={(job) => (
            <article className="panel flex flex-col gap-3 p-5 md:p-6">
              <div className="flex items-center gap-3">
                <LogoChip logo={job.logo} />
                <div>
                  <h2 className="text-xl font-semibold md:text-2xl">{job.org}</h2>
                  <p className="text-sm text-[var(--body)]">{job.role}</p>
                </div>
              </div>
              <p className="mono text-[11px] tracking-[0.1em] uppercase">
                <span className="text-[var(--amber)]">{job.when}</span>
                <span className="text-[var(--muted)]"> · {job.kind}</span>
              </p>
              <ul className="flex flex-col gap-2.5 border-t border-[var(--border)] pt-3 text-sm">
                {job.points.map((p) => (
                  <li key={p} className="flex gap-2 text-[var(--body)]">
                    <span className="mono text-[var(--amber)]">→</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </article>
          )}
        />
      </div>
    </>
  )
}
