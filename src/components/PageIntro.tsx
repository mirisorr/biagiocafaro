import type { ReactNode } from 'react'
import type { Area } from '../lib/content'
import { Crumb, Reveal, RiseText } from './ui'

/* Typographic opening shared by the area overview pages. */
export default function PageIntro({ area, current, title, lines, subtitle, aside }: { area?: Area; current?: string; title: string; lines?: string[]; subtitle: string; aside?: ReactNode }) {
  const rows = lines ?? [title]
  return (
    <section className="pt-32 pb-16 md:pt-44 md:pb-24">
      <div className="shell">
        {area && <Crumb area={area} current={current} />}
        <h1 className="t-display mt-10 text-[clamp(2.6rem,11vw,10.5rem)]" aria-label={title}>
          {rows.map((l, i) => (
            <RiseText key={l} text={l} delay={100 + i * 220} step={22} className={i % 2 === 1 ? 'md:pl-[12%]' : ''} />
          ))}
        </h1>
        <div className="grid-12 mt-12 gap-y-8 md:mt-16">
          <Reveal delay={500} className="col-span-4 md:col-span-4 lg:col-span-5">
            <p className="t-h3 text-stone">{subtitle}</p>
          </Reveal>
          {aside && (
            <Reveal delay={650} className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-8">
              {aside}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
