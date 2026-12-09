import { useEffect, useState } from 'react'
import { Link, useRouter } from '../lib/router'
import { AREAS, EMAIL, NAV } from '../lib/content'
import { Arrow, cx, Mark } from './ui'

export default function Header({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const { path } = useRouter()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      if (y > 400 && y > last + 4) setHidden(true)
      else if (y < last - 4 || y <= 400) setHidden(false)
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [path])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const light = tone === 'light' && !scrolled && !open
  const isActive = (to: string) => (to === '/' ? path === '/' : path.startsWith(to))

  return (
    <>
      <header
        className={cx(
          'fixed inset-x-0 top-0 z-50 transition-[transform,background-color,color] duration-500 ease-[var(--ease-out-expo)]',
          scrolled && !open ? 'bg-paper/85 text-ink backdrop-blur-md' : '',
          light ? 'text-paper' : 'text-ink',
          open && 'text-paper',
          hidden && !open ? '-translate-y-full' : 'translate-y-0',
        )}
      >
        <div className={cx('shell flex items-center justify-between transition-[height] duration-500', scrolled ? 'h-16' : 'h-20 md:h-24')}>
          <Link to="/" className="group flex items-baseline gap-2 font-display text-[1.35rem] leading-none tracking-[-0.01em]">
            <span>Biagio Cafaro</span>
            <Mark className="transition-transform duration-500 group-hover:translate-x-1 group-hover:rotate-45" />
          </Link>

          <nav aria-label="Principale" className="hidden items-center gap-1 lg:flex">
            {NAV.map((g) => {
              const a = AREAS[g.area]
              return (
                <div key={a.to} className="group/nav relative">
                  <Link
                    to={a.to}
                    className={cx('flex items-center gap-2 px-3 py-2 text-[0.875rem] transition-opacity hover:opacity-100', isActive(a.to) ? 'opacity-100' : 'opacity-70')}
                  >
                    <span className="text-[0.6875rem] text-signal">{a.n}</span>
                    {a.short}
                    {isActive(a.to) && <span className="absolute inset-x-3 bottom-0.5 h-px bg-signal" />}
                  </Link>
                  <div className="pointer-events-none absolute top-full left-0 pt-3 opacity-0 transition-all duration-300 group-hover/nav:pointer-events-auto group-hover/nav:opacity-100 group-focus-within/nav:pointer-events-auto group-focus-within/nav:opacity-100">
                    <div className="w-80 bg-ink p-2 text-paper shadow-2xl shadow-ink/20">
                      <Link to={a.to} className="t-label flex justify-between px-4 pt-3 pb-4 text-paper/50 hover:text-signal">
                        {a.label} <Arrow />
                      </Link>
                      {g.children.map((c) => (
                        <Link key={c.to} to={c.to} className="group/item flex items-center justify-between border-t border-paper/10 px-4 py-3.5 text-[0.9375rem] hover:bg-ink-2">
                          {c.label}
                          <Arrow className="-translate-x-2 text-signal opacity-0 transition-all group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
            <span className="mx-3 h-4 w-px bg-current opacity-25" />
            <Link to="/chi-sono/" className={cx('px-3 py-2 text-[0.875rem] transition-opacity hover:opacity-100', isActive('/chi-sono/') ? 'opacity-100' : 'opacity-70')}>
              Chi sono
            </Link>
            <Link
              to="/contatti/"
              className={cx(
                'ml-2 border px-4 py-2 text-[0.875rem] transition-colors',
                light ? 'border-paper/50 hover:border-signal hover:bg-signal' : 'border-ink/30 hover:border-ink hover:bg-ink hover:text-paper',
              )}
            >
              Contatti
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="group flex items-center gap-3 py-2 text-[0.875rem] lg:hidden"
          >
            <span>{open ? 'Chiudi' : 'Menu'}</span>
            <span className="relative block h-3 w-6">
              <span className={cx('absolute left-0 h-px w-full bg-current transition-all duration-500', open ? 'top-1.5 rotate-45' : 'top-0')} />
              <span className={cx('absolute left-0 h-px bg-current transition-all duration-500', open ? 'top-1.5 w-full -rotate-45' : 'top-3 w-4 group-hover:w-full')} />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile / tablet index */}
      <div
        id="site-menu"
        className={cx(
          'fixed inset-0 z-40 overflow-y-auto bg-ink text-paper transition-[clip-path] duration-700 ease-[var(--ease-out-expo)] lg:hidden',
          open ? '[clip-path:inset(0_0_0_0)]' : 'pointer-events-none [clip-path:inset(0_0_100%_0)]',
        )}
      >
        <div className="shell flex min-h-full flex-col pt-24 pb-10">
          <Link to="/" className="t-label mb-8 text-paper/50">
            Home
          </Link>
          <div className="space-y-8">
            {NAV.map((g, gi) => {
              const a = AREAS[g.area]
              return (
                <div key={a.to} className={cx('transition-all duration-700', open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0')} style={{ transitionDelay: open ? `${150 + gi * 80}ms` : '0ms' }}>
                  <Link to={a.to} className="flex items-baseline gap-3">
                    <span className="text-xs text-signal">{a.n}</span>
                    <span className="font-display text-[2rem] leading-none sm:text-[2.6rem]">{a.label}</span>
                  </Link>
                  <ul className="mt-4 ml-7 space-y-2 border-l border-paper/15 pl-4">
                    {g.children.map((c) => (
                      <li key={c.to}>
                        <Link to={c.to} className="block py-1 text-[1rem] text-paper/70 active:text-signal">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
          <div className="mt-10 flex gap-8 border-t border-paper/15 pt-8 font-display text-[1.75rem]">
            <Link to="/chi-sono/">Chi sono</Link>
            <Link to="/contatti/" className="text-signal">
              Contatti
            </Link>
          </div>
          <a href={`mailto:${EMAIL}`} className="mt-auto pt-10 text-sm text-paper/50">
            {EMAIL}
          </a>
        </div>
      </div>
    </>
  )
}
