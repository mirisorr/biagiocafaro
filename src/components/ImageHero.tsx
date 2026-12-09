import type { ReactNode } from 'react'
import type { Area } from '../lib/content'
import { Crumb, Reveal, RiseText } from './ui'

/* Full-bleed photographic opening for case studies. */
export default function ImageHero({ src, alt, area, current, title, children, overlay = 'rgba(20,20,18,.55)' }: { src: string; alt: string; area: Area; current: string; title: string; children?: ReactNode; overlay?: string }) {
  return (
    <section className="relative flex min-h-[92svh] flex-col overflow-hidden bg-ink text-paper">
      <img src={src} alt={alt} className="absolute inset-0 h-full w-full animate-[fade-in_1.4s_ease-out] object-cover" />
      <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${overlay} 10%, rgba(20,20,18,.15) 55%, rgba(20,20,18,.45))` }} />
      <div className="shell relative mt-auto pt-36 pb-12 md:pb-16">
        <Crumb area={area} current={current} tone="light" />
        <h1 className="t-display mt-8 text-[clamp(3.6rem,13vw,13rem)]" aria-label={title}>
          <RiseText text={title} delay={200} step={45} />
        </h1>
        <Reveal delay={600} className="mt-10 border-t border-paper/25 pt-6">
          {children}
        </Reveal>
      </div>
    </section>
  )
}
