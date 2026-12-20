import { Link } from 'react-router-dom'
import { whatIDo } from '../../data/whatIDo'
import Reveal from '../layout/Reveal'

export default function WhatIDo({ compact = false }) {
  return (
    <section className={compact ? 'mb-20' : 'mx-auto max-w-[1140px] px-6 pb-4 pt-4'}>
      <Reveal>
        <p className="eyebrow mb-8">What I do</p>
      </Reveal>
      <div className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${compact ? '' : 'lg:grid-cols-4'}`}>
        {whatIDo.map((card, i) => (
          <Reveal key={card.title} index={i}>
            <article className="flex h-full flex-col border border-[var(--line)] bg-[var(--surface)] p-5">
              <h3 className="mb-2 text-sm font-semibold text-[var(--text)]">{card.title}</h3>
              <p className="mb-4 text-sm leading-relaxed text-[var(--text-dim)]">{card.description}</p>

              <p className="mb-1.5 font-mono text-[0.65rem] uppercase tracking-widest text-[var(--text-dim)]">Proof</p>
              <p className="mb-4 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                {card.proof.map((p) =>
                  p.slug || p.to ? (
                    <Link
                      key={p.label}
                      to={p.slug ? `/work/${p.slug}` : p.to}
                      className="text-[var(--accent)] hover:underline"
                    >
                      {p.label}
                    </Link>
                  ) : (
                    <span key={p.label}>{p.label}</span>
                  )
                )}
              </p>

              <p className="mt-auto font-mono text-xs leading-relaxed text-[var(--text-dim)]">{card.tools.join(' · ')}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
