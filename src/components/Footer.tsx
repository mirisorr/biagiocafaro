import { Link } from '../lib/router'
import { AREAS, EMAIL, NAV } from '../lib/content'
import { Arrow, Mark } from './ui'

export default function Footer({ showClosing = true }: { showClosing?: boolean }) {
  return (
    <footer className="bg-ink text-paper">
      {showClosing && (
        <div className="shell pt-24 pb-20 md:pt-36 md:pb-28">
          <p className="t-lead max-w-xl text-paper/60">Hai un progetto imprenditoriale, politico, culturale o territoriale che ha bisogno di una direzione?</p>
          <Link to="/contatti/" className="group mt-8 flex flex-wrap items-end justify-between gap-6">
            <span className="t-display text-[clamp(4rem,15vw,15rem)] transition-colors duration-500 group-hover:text-signal">Parliamone.</span>
            <span className="mb-[2vw] inline-flex items-center gap-4 border-b border-paper/40 pb-2 text-lg transition-colors group-hover:border-signal group-hover:text-signal">
              Contattami <Arrow className="transition-transform duration-500 group-hover:translate-x-2" />
            </span>
          </Link>
        </div>
      )}

      <div className="shell grid gap-10 border-t border-paper/15 py-14 md:grid-cols-8 lg:grid-cols-12">
        <div className="md:col-span-8 lg:col-span-3">
          <div className="flex items-baseline gap-2 font-display text-2xl">
            Biagio Cafaro <Mark />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/55">Marketing Manager per imprese, politica e territori.</p>
          <a href={`mailto:${EMAIL}`} className="mt-6 inline-block text-sm text-paper/80 underline decoration-paper/30 underline-offset-4 hover:text-signal">
            {EMAIL}
          </a>
        </div>
        {NAV.map((g) => {
          const a = AREAS[g.area]
          return (
            <div key={a.to} className="md:col-span-2 lg:col-span-2">
              <Link to={a.to} className="t-label flex gap-2 text-paper/45 hover:text-paper">
                <span className="text-signal">{a.n}</span> {a.label}
              </Link>
              <ul className="mt-5 space-y-2.5 text-[0.9375rem]">
                {g.children.map((c) => (
                  <li key={c.to}>
                    <Link to={c.to} className="text-paper/80 transition-colors hover:text-signal">
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
        <div className="md:col-span-2 lg:col-span-3 lg:pl-10">
          <div className="t-label text-paper/45">Biagio</div>
          <ul className="mt-5 space-y-2.5 text-[0.9375rem]">
            <li>
              <Link to="/chi-sono/" className="text-paper/80 hover:text-signal">
                Chi sono
              </Link>
            </li>
            <li>
              <Link to="/contatti/" className="text-paper/80 hover:text-signal">
                Contatti
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="shell flex flex-col gap-3 border-t border-paper/15 py-6 text-xs text-paper/40 md:flex-row md:justify-between">
        <span>© {new Date().getFullYear()} Biagio Cafaro</span>
        <span>Cilento · Italia</span>
        <Link to="/contatti/#privacy" className="hover:text-paper">
          Informativa privacy
        </Link>
      </div>
    </footer>
  )
}
