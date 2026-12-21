import { useState } from 'react'
import { Link } from 'react-router-dom'
import { liveProjectCount, mainProjects } from '../data/projects'
import { awards } from '../data/wins'
import { profile } from '../data/profile'
import PageHeader from '../components/ui/PageHeader'

const COMMANDS = [
  { name: 'whoami', lines: [`${profile.name}, ${profile.role}`, 'Full-stack, web, mobile and applied AI', `${profile.location}. Building since ${profile.since}.`], more: 'Read the README', to: '/about' },
  {
    name: 'projects',
    lines: [...mainProjects.map((p) => `${p.slug.padEnd(16)}${p.status.toLowerCase()}`), `${liveProjectCount} live`],
    more: 'Open the service map',
    to: '/work',
  },
  { name: 'stack', lines: ['frontend  react, next.js, typescript', 'backend   fastapi, node.js, express, postgresql', 'mobile    react native, expo', 'ai        speech models, modal, ml pipelines'], more: 'See the stack', to: '/about/stack' },
  { name: 'wins', lines: [`${profile.wins} hackathon wins`, ...awards.slice(0, 3).map((a) => `${a.title.toLowerCase().padEnd(30)}${a.rank.toLowerCase()}`)], more: 'See the trophy case', to: '/about/wins' },
  { name: 'contact', lines: ['status: available for work', 'open a ticket, or find me on github, linkedin and x'], more: 'Open a ticket', to: '/contact' },
]

export default function Lab() {
  const [index, setIndex] = useState(0)
  const cmd = COMMANDS[index]

  return (
    <div className="wrap">
      <PageHeader kicker="Lab · a console for the curious" title="Run a command. Get the facts." />
      <div className="terminal mt-4 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--deep)]">
        <div className="scroller flex gap-1.5 border-b border-[var(--border)] bg-[var(--panel)] p-2.5" role="group" aria-label="Commands">
          {COMMANDS.map((c, i) => (
            <button key={c.name} type="button" className="pick mono shrink-0 !rounded-lg" aria-pressed={i === index} onClick={() => setIndex(i)}>
              {c.name}
            </button>
          ))}
        </div>
        <div className="mono flex min-h-[240px] min-w-0 flex-col gap-1.5 p-4 text-[12.5px] md:p-5" aria-live="polite">
        <p className="mb-1 break-all text-[var(--amber)]">abdulwahab@lagos:~$ {cmd.name}</p>
        {cmd.lines.map((l) => (
          <p key={l} className="whitespace-pre-wrap break-words text-[var(--body)]">
            {l}
          </p>
        ))}
        <Link to={cmd.to} className="link mt-2 w-fit text-[13px]">
          {cmd.more} →
        </Link>
        </div>
      </div>
    </div>
  )
}
