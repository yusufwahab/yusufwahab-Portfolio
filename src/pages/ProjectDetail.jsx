import { Fragment } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { mainProjects, projects, statusOf } from '../data/projects'
import LogoTags from '../components/ui/LogoTag'
import LogoChip from '../components/ui/LogoChip'
import ArchitectureTable from '../components/work/ArchitectureTable'
import Gallery from '../components/work/Gallery'

const display = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

function Section({ title, children }) {
  return (
    <section className="flex flex-col gap-4 py-4">
      <h2 className="kicker muted">{title}</h2>
      {children}
    </section>
  )
}

function Log({ title, lines }) {
  return (
    <section className="panel terminal flex flex-col gap-3 p-4 md:p-4">
      <h2 className="kicker">{title}</h2>
      {lines.map((line) => (
        <p key={line} className="text-sm text-[var(--body)]">
          <span className="mono text-[var(--amber)]">&gt;</span> {line}
        </p>
      ))}
    </section>
  )
}

function FileRow({ label, children }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[var(--divider)] pb-2 last:border-b-0 last:pb-0">
      <dt className="shrink-0 text-[var(--muted)]">{label}</dt>
      <dd className="min-w-0 text-right break-words">{children}</dd>
    </div>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)
  if (!project) return <Navigate to="/work" replace />

  const next = mainProjects[(mainProjects.indexOf(project) + 1) % mainProjects.length]
  const status = statusOf(project)
  const chips = project.chips ?? project.awards ?? []
  const rest = project.gallery.slice(1)

  return (
    <div className="wrap">
      <div className="flex flex-wrap items-stretch gap-4 md:p-4 pt-7 pb-4 md:gap-10">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col justify-center gap-4">
          <p className="kicker" style={{ color: status.color }}>
            Case file {String(projects.indexOf(project) + 1).padStart(2, '0')} · {status.label}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <h1 className="title" style={{ fontSize: 'clamp(30px, 4.6vw, 48px)' }}>
              {project.name}
            </h1>
            <LogoChip logo={project.logo} />
          </div>
          <p className="max-w-[620px] text-base leading-snug md:text-lg text-[var(--body)]">{project.summary}</p>
          {project.whyItMatters && <p className="max-w-[620px] text-[var(--soft)]">{project.whyItMatters}</p>}
          {chips.length > 0 && (
            <ul className="flex flex-wrap gap-2.5">
              {chips.map((c) => (
                <li key={c} className={`chip ${c.startsWith('Thematic') ? 'amber' : ''}`}>
                  {c}
                </li>
              ))}
            </ul>
          )}
        </div>
        <img
          src={project.cover.src}
          alt={project.cover.alt}
          width={project.cover.width ?? 1600}
          height={project.cover.height ?? 900}
          className="cover h-48 w-full min-w-0 flex-[1_1_340px] rounded-2xl border border-[var(--border)] object-cover object-top md:h-72 md:w-auto"
        />
      </div>

      {project.metrics && (
        <ul className="grid grid-cols-2 gap-2.5 py-2 md:flex md:flex-wrap">
          {project.metrics.map(([value, label]) => (
            <li key={label} className="panel px-4 py-3 md:flex-[1_1_180px]">
              <div className="text-xl font-semibold text-[var(--amber)]">{value}</div>
              <div className="mono pt-1.5 text-xs tracking-[0.1em] text-[var(--muted)] uppercase">{label}</div>
            </li>
          ))}
        </ul>
      )}

      {project.flow && (
        <Section title="How it flows">
          <ol className="flex flex-col items-stretch md:flex-row">
            {project.flow.map(([name, text], i) => (
              <Fragment key={name}>
                {i > 0 && (
                  <li aria-hidden="true" className="mono flex items-center justify-center text-lg text-[var(--amber)] md:w-7">
                    <span className="rotate-90 md:rotate-0">→</span>
                  </li>
                )}
                <li className="panel alt flex flex-1 flex-col gap-2 p-4">
                  <span className="mono text-xs text-[var(--amber)]">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-base font-semibold">{name}</span>
                  <span className="text-sm text-[var(--soft)]">{text}</span>
                </li>
              </Fragment>
            ))}
          </ol>
        </Section>
      )}

      <div className="flex flex-wrap items-start gap-4 md:p-4 py-4">
        <div className="flex min-w-0 flex-[1_1_400px] flex-col">
          {project.decisions ? <Log title="Decisions log" lines={project.decisions} /> : <Log title="Highlights" lines={project.highlights} />}
        </div>
        <section className="panel terminal flex min-w-0 flex-[1_1_320px] flex-col gap-3 p-4 md:p-4 text-sm">
          <h2 className="kicker muted">File</h2>
          <dl className="flex flex-col gap-3">
            {project.team && <FileRow label="Team">{project.team}</FileRow>}
            {!project.team && project.role && <FileRow label="Role">{project.role}</FileRow>}
            {project.partOf && <FileRow label="Part of">Yabvil</FileRow>}
            <FileRow label="Status">{project.status}</FileRow>
            {project.stackTags.length > 0 && (
              <FileRow label="Stack">
                <LogoTags names={project.stackTags} className="justify-end" />
              </FileRow>
            )}
            {project.githubUrl && (
              <FileRow label="Code">
                <a className="link" href={project.githubUrl} target="_blank" rel="noopener">
                  {display(project.githubUrl)}
                </a>
              </FileRow>
            )}
            {project.liveUrl && (
              <FileRow label="Live">
                <a className="link" href={project.liveUrl} target="_blank" rel="noopener">
                  {display(project.liveUrl)}
                </a>
              </FileRow>
            )}
          </dl>
        </section>
      </div>

      {rest.length > 0 && (
        <Section title={slug === 'avenza' ? 'On stage' : 'Gallery'}>
          <Gallery images={slug === 'avenza' ? rest.map((g) => ({ ...g, alt: 'Pitching Avenza on stage at Access Youth Tech Forge 2026' })) : rest} />
        </Section>
      )}

      {project.architecture?.length > 0 && (
        <Section title="Architecture">
          <ArchitectureTable rows={project.architecture} />
        </Section>
      )}

      <nav aria-label="Case files" className="flex flex-wrap gap-4 pt-6">
        <Link to="/work" className="card-link flex flex-[1_1_280px] flex-col gap-1.5 rounded-[14px] border border-[var(--border-2)] p-4">
          <span className="mono text-xs tracking-[0.12em] text-[var(--muted)]">← BACK</span>
          <span className="text-base font-semibold">All services</span>
        </Link>
        <Link to={`/work/${next.slug}`} className="flex flex-[1_1_280px] flex-col gap-1.5 rounded-[14px] border border-[var(--amber)] p-4 text-right">
          <span className="mono text-xs tracking-[0.12em] text-[var(--amber)]">NEXT CASE FILE →</span>
          <span className="text-base font-semibold">{next.name}</span>
        </Link>
      </nav>
    </div>
  )
}
