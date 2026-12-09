import type { CSSProperties, ReactNode } from 'react'
import { Link } from '../lib/router'
import { AREAS, CASES, type Area } from '../lib/content'

const cx = (...c: (string | false | undefined | null)[]) => c.filter(Boolean).join(' ')
export { cx }

/* ---------- Motion ---------- */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'p' | 'h2' | 'h3' | 'li' | 'section' | 'span'
}) {
  return (
    <Tag data-reveal="" className={className} style={{ '--d': `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  )
}

/* Splits a line into characters that rise in sequence. */
export function RiseText({ text, delay = 0, step = 40, className }: { text: string; delay?: number; step?: number; className?: string }) {
  let idx = 0
  return (
    <span className={cx('block', className)} aria-label={text}>
      {text.split(' ').map((word, w) => (
        <span key={w} aria-hidden className="rise mr-[0.22em] -mb-[0.16em] inline-block overflow-hidden pb-[0.22em] align-top whitespace-nowrap last:mr-0">
          {word.split('').map((ch) => {
            const d = delay + idx++ * step
            return (
              <span key={idx} style={{ '--d': `${d}ms` } as CSSProperties}>
                {ch}
              </span>
            )
          })}
        </span>
      ))}
    </span>
  )
}

/* ---------- Imagery ---------- */
export function Figure({
  src,
  alt,
  caption,
  className,
  imgClassName,
  tone,
}: {
  src: string
  alt: string
  caption?: string
  className?: string
  imgClassName?: string
  tone?: 'mono' | 'warm'
}) {
  return (
    <figure className={cx('relative', className)}>
      <div data-reveal-img="" className="relative h-full w-full overflow-hidden bg-paper-2">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={cx(
            'h-full w-full object-cover',
            tone === 'mono' && 'grayscale contrast-[1.05]',
            tone === 'warm' && 'sepia-[.15] saturate-[.85]',
            imgClassName,
          )}
        />
      </div>
      {caption && (
        <figcaption className="t-label mt-3 flex items-center gap-2 text-stone">
          <span className="h-px w-5 bg-current" />
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

/* ---------- Icons ---------- */
export function Arrow({ className, dir = 'right' }: { className?: string; dir?: 'right' | 'up-right' | 'left' | 'down' }) {
  const rot = { right: 0, 'up-right': -45, left: 180, down: 90 }[dir]
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cx('h-[1em] w-[1em]', className)} style={{ transform: `rotate(${rot}deg)` }} aria-hidden>
      <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  )
}

/* The recurring "direction mark": a square with a vector, the visual
   shorthand for "prima degli strumenti viene la direzione". */
export function Mark({ className }: { className?: string }) {
  return <span aria-hidden className={cx('inline-block h-[0.42em] w-[0.42em] bg-signal', className)} />
}

/* ---------- CTAs ---------- */
export function Cta({
  to,
  children,
  variant = 'line',
  className,
  external,
}: {
  to: string
  children: ReactNode
  variant?: 'line' | 'solid' | 'signal' | 'light'
  className?: string
  external?: boolean
}) {
  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      <span className="relative z-10 inline-flex h-5 w-5 items-center justify-center overflow-hidden">
        <Arrow dir={external ? 'up-right' : 'right'} className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-[140%]" />
        <Arrow dir={external ? 'up-right' : 'right'} className="absolute -translate-x-[140%] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0" />
      </span>
    </>
  )
  const styles = {
    line: 'border-b border-current pb-2 hover:text-signal',
    light: 'border-b border-paper/60 pb-2 text-paper hover:border-signal hover:text-signal',
    solid:
      'overflow-hidden bg-ink px-6 py-4 text-paper before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-signal before:transition-transform before:duration-500 before:ease-[var(--ease-out-expo)] hover:before:scale-x-100',
    signal:
      'overflow-hidden bg-signal px-6 py-4 text-paper before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-ink before:transition-transform before:duration-500 before:ease-[var(--ease-out-expo)] hover:before:scale-x-100',
  }[variant]
  const cls = cx('group relative inline-flex items-center gap-4 text-[0.95rem] font-medium tracking-[-0.01em] transition-colors duration-300', styles, className)
  if (external)
    return (
      <a href={to} target="_blank" rel="noreferrer" className={cls}>
        {inner}
      </a>
    )
  return (
    <Link to={to} className={cls}>
      {inner}
    </Link>
  )
}

/* ---------- Labels & headings ---------- */
export function Label({ children, className, n }: { children: ReactNode; className?: string; n?: string }) {
  return (
    <div className={cx('t-label flex items-center gap-3', className)}>
      {n && <span className="text-signal">{n}</span>}
      {n && <span className="h-px w-6 bg-current opacity-40" />}
      <span>{children}</span>
    </div>
  )
}

export function Crumb({ area, current, tone = 'dark' }: { area: Area; current?: string; tone?: 'dark' | 'light' }) {
  const a = AREAS[area]
  return (
    <nav aria-label="Percorso" className={cx('t-label flex flex-wrap items-center gap-3', tone === 'light' ? 'text-paper/70' : 'text-stone')}>
      <span className="text-signal">{a.n}</span>
      <Link to={a.to} className={cx('transition-colors', tone === 'light' ? 'hover:text-paper' : 'hover:text-ink')}>
        {a.label}
      </Link>
      {current && (
        <>
          <span className="opacity-50">/</span>
          <span className={tone === 'light' ? 'text-paper' : 'text-ink'}>{current}</span>
        </>
      )}
    </nav>
  )
}

export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx('t-body space-y-5 text-ink-3 [&_strong]:font-medium [&_strong]:text-ink', className)}>{children}</div>
}

/* ---------- Case-study blocks ---------- */
export function KeyFacts({ items, tone = 'paper', title = 'Elementi chiave' }: { items: [string, string][]; tone?: 'paper' | 'ink'; title?: string }) {
  const dark = tone === 'ink'
  return (
    <div>
      <Label className={dark ? 'text-paper/60' : 'text-stone'}>{title}</Label>
      <dl className={cx('mt-6 border-t', dark ? 'border-paper/15' : 'border-ink/15')}>
        {items.map(([k, v], i) => (
          <Reveal key={k} delay={i * 60}>
            <div className={cx('grid grid-cols-1 gap-1 border-b py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-6', dark ? 'border-paper/15' : 'border-ink/15')}>
              <dt className={cx('t-label pt-1', dark ? 'text-paper/50' : 'text-stone')}>{k}</dt>
              <dd className={cx('text-[1.0625rem] leading-snug', dark ? 'text-paper' : 'text-ink')}>{v}</dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </div>
  )
}

/* Distinguishes Biagio's personal role from Qcore's operational work. */
export function RoleSplit({ personal, team, teamLabel = 'Con Qcore', tone = 'paper' }: { personal: string; team: string; teamLabel?: string; tone?: 'paper' | 'ink' }) {
  const dark = tone === 'ink'
  return (
    <div className={cx('grid gap-px md:grid-cols-2', dark ? 'bg-paper/15' : 'bg-ink/15')}>
      <div className={cx('p-6 md:p-8', dark ? 'bg-ink' : 'bg-paper')}>
        <div className="t-label flex items-center gap-2 text-signal">
          <Mark /> Il mio ruolo
        </div>
        <p className={cx('mt-5 text-lg leading-snug md:text-xl', dark ? 'text-paper' : 'text-ink')}>{personal}</p>
      </div>
      <div className={cx('p-6 md:p-8', dark ? 'bg-ink-2' : 'bg-paper-2')}>
        <div className={cx('t-label flex items-center gap-2', dark ? 'text-paper/60' : 'text-stone')}>
          <span className="inline-block h-[0.42em] w-[0.42em] border border-current" /> {teamLabel}
        </div>
        <p className={cx('mt-5 text-lg leading-snug md:text-xl', dark ? 'text-paper/80' : 'text-ink-3')}>{team}</p>
      </div>
    </div>
  )
}

export function NextCase({ current }: { current: string }) {
  const i = CASES.findIndex((c) => c.to === current)
  const prev = CASES[(i - 1 + CASES.length) % CASES.length]
  const next = CASES[(i + 1) % CASES.length]
  return (
    <section className="border-t border-ink/15">
      <div className="shell grid md:grid-cols-[1fr_2fr]">
        <Link to={prev.to} className="group flex flex-col justify-between gap-8 border-b border-ink/15 py-10 md:border-r md:border-b-0 md:py-14 md:pr-10">
          <span className="t-label flex items-center gap-3 text-stone">
            <Arrow dir="left" className="transition-transform group-hover:-translate-x-1" /> Caso precedente
          </span>
          <span className="t-h3 transition-colors group-hover:text-signal">{prev.name}</span>
        </Link>
        <Link to={next.to} className="group relative grid items-end gap-6 py-10 md:grid-cols-[1fr_auto] md:py-14 md:pl-10">
          <div>
            <span className="t-label flex items-center gap-3 text-stone">
              {AREAS[next.area].n} — Caso successivo <Arrow className="transition-transform group-hover:translate-x-1" />
            </span>
            <span className="t-h2 mt-6 block transition-colors group-hover:text-signal">{next.name}</span>
          </div>
          <div className="hidden h-32 w-48 overflow-hidden md:block">
            <img src={next.image} alt="" className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
          </div>
        </Link>
      </div>
    </section>
  )
}

export function Placeholder({ label, className, tone = 'paper' }: { label: string; className?: string; tone?: 'paper' | 'ink' }) {
  return (
    <div
      className={cx(
        'relative flex items-end overflow-hidden p-5',
        tone === 'ink' ? 'bg-ink-2 text-paper/50' : 'bg-paper-2 text-stone',
        className,
      )}
    >
      <svg className="absolute inset-0 h-full w-full opacity-[.35]" aria-hidden>
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="0.5" />
        <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" strokeWidth="0.5" />
      </svg>
      <span className="t-label relative">{label}</span>
    </div>
  )
}
