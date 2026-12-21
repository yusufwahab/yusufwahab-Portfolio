import { useState } from 'react'
import { track } from '../lib/analytics'
import { profile } from '../data/profile'
import { socials } from '../data/socials'
import { SocialIcon } from '../components/ui/Socials'

const KINDS = ['Role', 'Project', 'Just saying hi']
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xqegljaj'

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [errors, setErrors] = useState({})
  const [kind, setKind] = useState(KINDS[0])

  function validate(data) {
    const next = {}
    if (!data.get('name')?.toString().trim()) next.name = 'Name is required.'
    const email = data.get('email')?.toString().trim() || ''
    if (!email) next.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Enter a valid email.'
    if (!data.get('message')?.toString().trim()) next.message = 'Message is required.'
    return next
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const validationErrors = validate(data)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setStatus('submitting')
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setStatus('success')
        track('contact-sent', { kind })
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const fields = [
    ['name', 'NAME', 'text', 'name'],
    ['email', 'EMAIL', 'email', 'email'],
    ['message', 'WHAT NEEDS TO SHIP', null, 'off'],
  ]

  return (
    <div className="wrap">
      <div className="flex flex-wrap items-start gap-6 pt-7 pb-4 md:gap-12">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-4">
          <p className="kicker">Open a ticket</p>
          <h1 className="title">Have something that needs to ship?</h1>
          <div className="flex flex-wrap gap-2" role="group" aria-label="What is this about?">
            {KINDS.map((k) => (
              <button key={k} type="button" className="pick" aria-pressed={k === kind} onClick={() => setKind(k)}>
                {k}
              </button>
            ))}
          </div>
          <form onSubmit={handleSubmit} noValidate className="flex max-w-[560px] flex-col gap-3.5">
            <input type="hidden" name="topic" value={kind} />
            {fields.map(([id, label, type, auto]) => (
              <div key={id}>
                <label htmlFor={id} className="mono mb-1.5 block text-xs tracking-[0.1em] text-[var(--muted-2)]">
                  {label}
                </label>
                {type ? (
                  <input id={id} name={id} type={type} autoComplete={auto} className="field h-10" aria-invalid={!!errors[id]} />
                ) : (
                  <textarea id={id} name={id} rows={3} className="field resize-y" aria-invalid={!!errors[id]} />
                )}
                {errors[id] && <p className="mt-1 text-sm text-[var(--danger)]">{errors[id]}</p>}
              </div>
            ))}
            <button type="submit" disabled={status === 'submitting'} className="btn primary self-start !px-7">
              {status === 'submitting' ? 'Sending…' : 'Send ticket →'}
            </button>
            <p role="status" aria-live="polite" className="min-h-6 text-sm text-[var(--soft)]">
              {status === 'success' && 'Message sent! I’ll get back to you soon.'}
              {status === 'error' && 'Something went wrong. Please try again or email me directly.'}
            </p>
          </form>
        </div>
        <aside className="panel alt flex min-w-0 flex-[1_1_280px] flex-col gap-3 p-4 md:max-w-[340px] md:p-5">
          <h2 className="kicker muted">Direct lines</h2>
          {socials.map((s) => (
            <a key={s.icon} href={s.href} className="group flex items-center gap-3" {...(s.external ? { target: '_blank', rel: 'noopener' } : {})}>
              <span className="icon-btn group-hover:border-[var(--amber)]">
                <SocialIcon name={s.icon} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium group-hover:text-[var(--amber)]">{s.label}</span>
                <span className="block text-xs break-words text-[var(--muted)]">{s.handle}</span>
              </span>
            </a>
          ))}
          <a href={profile.resumeUrl} target="_blank" rel="noopener" className="btn">
            Download CV
          </a>
          <p className="border-t border-[var(--divider)] pt-3.5 text-sm text-[var(--soft)]">Email is the fastest way to reach me.</p>
        </aside>
      </div>
    </div>
  )
}
