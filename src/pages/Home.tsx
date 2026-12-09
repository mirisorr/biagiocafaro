import { useRef, useState } from 'react'
import { Link } from '../lib/router'
import { AREAS, PROJECTS, type Area } from '../lib/content'
import { Arrow, Cta, cx, Figure, Label, Mark, Prose, Reveal, RiseText } from '../components/ui'

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <AreaImpresa />
      <AreaPolitica />
      <AreaTerritori />
      <Progetti />
      <Approccio />
    </>
  )
}

/* ------------------------------------------------------------------ */
function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden pt-28 md:pt-32">
      {/* faint construction grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
        <div className="shell grid-12 h-full">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className={cx('h-full border-l border-ink/[0.06]', i > 7 && 'hidden lg:block')} />
          ))}
        </div>
      </div>

      <div className="shell relative flex flex-1 flex-col">
        <div className="t-label flex items-center justify-between text-stone">
          <span className="flex items-center gap-3">
            <Mark /> Marketing Manager
          </span>
          <span className="hidden md:block">Imprese — Politica — Territori</span>
          <span>Cilento, IT</span>
        </div>

        <h1 className="t-display mt-[9vh] text-[23vw] uppercase md:mt-[7vh] md:text-[17vw] xl:text-[15.5rem]">
          <RiseText text="Biagio" delay={150} step={55} />
          <span className="flex items-end gap-[3vw] md:pl-[22%]">
            <RiseText text="Cafaro" delay={420} step={55} />
            <span className="mb-[0.12em] hidden h-[0.16em] w-[0.16em] shrink-0 animate-[fade-in_1s_1.4s_both] bg-signal md:block" aria-hidden />
          </span>
        </h1>

        <div className="grid-12 mt-auto gap-y-8 pt-12 pb-10 md:pb-12">
          <Reveal delay={900} className="col-span-4 md:col-span-4 lg:col-span-5">
            <h2 className="t-h3 max-w-md">Marketing Manager per imprese, politica e territori.</h2>
          </Reveal>
          <Reveal delay={1050} className="col-span-4 md:col-span-4 lg:col-span-4 lg:col-start-8">
            <p className="t-lead text-ink-3">Lavoro con aziende, enti, candidati e progetti territoriali per costruire identità, posizionamento, fiducia e crescita.</p>
          </Reveal>
        </div>
      </div>

      <nav aria-label="Aree professionali" className="relative border-t border-ink/15">
        <div className="shell grid md:grid-cols-3">
          {(Object.keys(AREAS) as Area[]).map((k, i) => {
            const a = AREAS[k]
            return (
              <a
                key={k}
                href={`#${k}`}
                className={cx(
                  'group relative flex items-center justify-between gap-4 py-4 md:py-6',
                  i > 0 && 'border-t border-ink/15 md:border-t-0 md:border-l md:pl-6',
                  i < 2 && 'md:pr-6',
                )}
              >
                <span className="absolute inset-x-0 -top-px h-px origin-left scale-x-0 bg-signal transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
                <span className="flex items-baseline gap-4">
                  <span className="text-xs text-signal">{a.n}</span>
                  <span className="text-[0.9375rem] font-medium">{a.label}</span>
                </span>
                <Arrow dir="down" className="text-stone transition-transform duration-500 group-hover:translate-y-1 group-hover:text-signal" />
              </a>
            )
          })}
        </div>
      </nav>
    </section>
  )
}

function Manifesto() {
  return (
    <section className="bg-paper py-24 md:py-40">
      <div className="shell grid-12 gap-y-10">
        <Reveal className="col-span-4 md:col-span-2">
          <Label className="text-stone">Visione</Label>
        </Reveal>
        <div className="col-span-4 md:col-span-6 lg:col-span-9 lg:col-start-4">
          <Reveal>
            <p className="font-display text-[clamp(1.75rem,3.6vw,3.5rem)] leading-[1.06] tracking-[-0.015em]">
              Ogni progetto parte da un contesto, da una storia e da obiettivi differenti. <span className="text-stone">Il mio lavoro è comprenderli, individuare una direzione e costruire le strategie e gli strumenti necessari per svilupparla.</span>
            </p>
          </Reveal>
          <Reveal delay={150} className="mt-12 flex flex-col gap-6 border-t border-ink/15 pt-8 md:flex-row md:items-start md:justify-between">
            <p className="t-body max-w-lg text-ink-3">
              Insieme a <Link to="/imprese/qcore/" className="font-medium text-ink underline decoration-signal decoration-2 underline-offset-4 hover:text-signal">Qcore</Link> trasformo questa visione in progetti concreti di marketing territoriale, strategia politica, branding e crescita d'impresa.
            </p>
            <Cta to="/chi-sono/">Chi sono</Cta>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------- 01 Impresa ---------------- */
function AreaImpresa() {
  const rows = [
    { name: 'Qcore', to: '/imprese/qcore/', meta: 'Fondata nel 2022', role: 'Fondatore' },
    { name: 'Elaion', to: '/imprese/elaion/', meta: 'Ascea Paese', role: 'Imprenditore' },
    { name: "Consulenza e sviluppo d'impresa", to: '/imprese/consulenza-sviluppo-impresa/', meta: '2016 — oggi', role: 'Consulente' },
  ]
  return (
    <section id="impresa" className="scroll-mt-16 border-t border-ink/15 bg-paper pt-16 pb-24 md:pt-20 md:pb-36">
      <div className="shell">
        <div className="flex items-start justify-between">
          <Label n="01" className="text-stone">
            Area professionale
          </Label>
          <span className="t-display hidden text-[9rem] leading-none text-ink/[0.07] md:block">01</span>
        </div>

        <div className="grid-12 mt-6 gap-y-14 md:-mt-16">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <Reveal>
              <h2 className="font-display text-[clamp(2.5rem,9vw,4.75rem)] leading-[0.95] tracking-[-0.02em] lg:text-[clamp(2.5rem,4.4vw,4.25rem)]">Impresa e posizionamento</h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="t-lead mt-6 text-stone">Strategia, esperienza imprenditoriale e crescita.</p>
            </Reveal>
            <Reveal delay={150} className="mt-10">
              <Prose>
                <p>
                  Prima ancora di affiancare le imprese come consulente, ho scelto di fare impresa in prima persona. Un percorso che mi ha portato a fondare e sviluppare Qcore e a costruire progetti imprenditoriali come Elaion, confrontandomi direttamente con investimenti, organizzazione, mercato e risultati.
                </p>
                <p>Negli anni ho lavorato anche al fianco di aziende e realtà strutturate, prima come consulente e strategist, poi attraverso Qcore, maturando esperienze in settori differenti, dal food al retail, dall'ospitalità ai servizi.</p>
              </Prose>
            </Reveal>
          </div>

          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <div className="relative pb-20 md:pb-28">
              <Figure src="/images/elaion.jpg" alt="Ambienti in pietra di un antico frantoio recuperato" caption="Elaion — immagine di riferimento" className="aspect-[4/3] w-full md:w-[86%]" />
              <Figure
                src="/images/qcore-team.jpg"
                alt="Il team al lavoro in studio"
                caption="Qcore — immagine di riferimento"
                className="absolute right-0 bottom-0 aspect-[4/3] w-[52%] border-[6px] border-paper md:w-[46%] md:border-8"
              />
            </div>
          </div>
        </div>

        {/* the dual experience: entrepreneur + consultant */}
        <Reveal className="mt-16 grid gap-px bg-ink/15 md:mt-24 md:grid-cols-2">
          <div className="bg-paper p-6 md:p-10">
            <div className="t-label text-signal">Da imprenditore</div>
            <p className="mt-4 font-display text-2xl leading-tight md:text-3xl">Qcore, Elaion</p>
            <p className="mt-3 text-sm leading-relaxed text-stone">Investimenti, organizzazione, mercato e risultati, vissuti in prima persona.</p>
          </div>
          <div className="bg-paper p-6 md:p-10">
            <div className="t-label text-stone">Da consulente</div>
            <p className="mt-4 font-display text-2xl leading-tight md:text-3xl">Farmacia San Vito, Confartigianato Salerno, Nola Ferramenta, In Reception</p>
            <p className="mt-3 text-sm leading-relaxed text-stone">Marketing, posizionamento e sviluppo al fianco di altre organizzazioni.</p>
          </div>
        </Reveal>
        <Reveal className="grid-12 mt-10">
          <p className="t-lead col-span-4 md:col-span-6 lg:col-span-7">
            È questa doppia esperienza, da imprenditore e da consulente, che oggi porto nel lavoro con le aziende: conoscere le difficoltà di chi fa impresa e avere le competenze per accompagnarne le scelte di marketing, posizionamento e sviluppo.
          </p>
        </Reveal>

        <ul className="mt-16 border-t border-ink">
          {rows.map((r, i) => (
            <Reveal as="li" key={r.to} delay={i * 80}>
              <Link to={r.to} className="group grid grid-cols-[1fr_auto] items-center gap-4 border-b border-ink/15 py-6 md:grid-cols-[3rem_1fr_12rem_10rem_2rem] md:py-7">
                <span className="hidden text-xs text-stone md:block">0{i + 1}</span>
                <span className="font-display text-[1.6rem] leading-none transition-transform duration-500 group-hover:translate-x-2 md:text-[2.4rem]">{r.name}</span>
                <span className="hidden text-sm text-stone md:block">{r.meta}</span>
                <span className="t-label hidden text-stone md:block">{r.role}</span>
                <Arrow className="text-xl transition-all duration-500 group-hover:text-signal md:-translate-x-3 md:opacity-0 md:group-hover:translate-x-0 md:group-hover:opacity-100" />
              </Link>
            </Reveal>
          ))}
        </ul>
        <div className="mt-10">
          <Cta to="/imprese/" variant="solid">
            Scopri i progetti d'impresa
          </Cta>
        </div>
      </div>
    </section>
  )
}

/* ---------------- 02 Politica ---------------- */
const CAMPAIGNS = [
  {
    year: '2018 — 2020',
    name: 'Luca Cascone',
    tag: '#DirezioneCampania',
    claim: 'Sulla strada giusta',
    role: 'Project manager in Alab Agency',
    outcome: 'Riconferma in Consiglio regionale',
    to: '/strategia-politica/#cascone',
    image: '/images/ascea-piazza.jpg',
  },
  {
    year: '2024 — oggi',
    name: 'Ascea Futura',
    tag: 'Stefano Sansone',
    claim: 'Sicura. Smart. Sostenibile.',
    role: 'Strategia elettorale e consulenza politica',
    outcome: 'Vittoria elettorale',
    to: '/strategia-politica/ascea-futura-stefano-sansone/',
    image: '/images/ascea-piazza.jpg',
  },
  {
    year: '2026',
    name: 'SuPer Positano',
    tag: 'Gabriella Guida',
    claim: 'Meriti di viverla',
    role: 'Strategia elettorale e comunicazione politica',
    outcome: 'Vittoria elettorale',
    to: '/strategia-politica/super-positano-gabriella-guida/',
    image: '/images/positano.jpg',
  },
]

function AreaPolitica() {
  const [hover, setHover] = useState<number | null>(null)
  return (
    <section id="politica" className="relative scroll-mt-16 overflow-hidden bg-ink pt-16 pb-24 text-paper md:pt-20 md:pb-36">
      <div className="shell">
        <div className="flex items-start justify-between">
          <Label n="02" className="text-paper/50">
            Area professionale
          </Label>
          <span className="t-display hidden text-[9rem] leading-none text-paper/[0.06] md:block">02</span>
        </div>

        <Reveal className="md:-mt-12">
          <h2 className="t-label text-paper/60">Strategia politica e consenso</h2>
        </Reveal>
        <div className="mt-8 font-display text-[clamp(2.6rem,7.4vw,7.75rem)] leading-[0.95] tracking-[-0.02em]">
          <Reveal>Tre percorsi politici.</Reveal>
          <Reveal delay={120} className="md:pl-[16%]">
            Tre vittorie<span className="text-signal">.</span>
          </Reveal>
          <Reveal delay={240} className="text-paper/35 lg:pl-[32%]">
            Tre modi diversi di costruire consenso.
          </Reveal>
        </div>

        <div className="grid-12 mt-20 gap-y-10 md:mt-28">
          <Reveal className="col-span-4 md:col-span-4 lg:col-span-5">
            <Prose className="text-paper/70 [&_strong]:text-paper">
              <p>
                Negli ultimi anni ho affiancato candidati, amministratori e gruppi civici in percorsi politici diversi, lavorando soprattutto sulla <strong>strategia</strong>: lettura del contesto, posizionamento, individuazione dei temi, costruzione della narrazione e accompagnamento nelle fasi decisive della campagna.
              </p>
            </Prose>
          </Reveal>
          <Reveal delay={120} className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-8">
            <p className="t-lead text-paper">Costruire consenso non significa soltanto comunicare meglio, significa dare forma a una visione.</p>
          </Reveal>
        </div>

        {/* Campaign ledger */}
        <div className="relative mt-16 md:mt-20" onMouseLeave={() => setHover(null)}>
          <div className="t-label hidden grid-cols-[9rem_1fr_1.3fr_14rem] gap-6 border-b border-paper/20 pb-4 text-paper/40 lg:grid">
            <span>Periodo</span>
            <span>Percorso</span>
            <span>Claim</span>
            <span>Esito</span>
          </div>
          {CAMPAIGNS.map((c, i) => (
            <Reveal key={c.name} delay={i * 90}>
              <Link
                to={c.to}
                onMouseEnter={() => setHover(i)}
                className={cx('group relative grid gap-3 border-b border-paper/20 py-8 transition-opacity duration-500 lg:grid-cols-[9rem_1fr_1.3fr_14rem] lg:items-baseline lg:gap-6 lg:py-10', hover !== null && hover !== i && 'lg:opacity-35')}
              >
                <span className="text-sm text-paper/50">{c.year}</span>
                <span>
                  <span className="block font-display text-3xl leading-none md:text-4xl">{c.name}</span>
                  <span className="mt-2 block text-sm text-paper/50">{c.tag}</span>
                </span>
                <span className="font-display text-2xl leading-tight text-signal md:text-[2rem]">«{c.claim}»</span>
                <span className="flex items-baseline justify-between gap-4 text-sm">
                  <span>
                    <span className="block text-paper">{c.outcome}</span>
                    <span className="mt-1 block text-paper/50">{c.role}</span>
                  </span>
                  <Arrow className="shrink-0 text-lg transition-transform duration-500 group-hover:translate-x-1 group-hover:text-signal" />
                </span>
              </Link>
            </Reveal>
          ))}
          {/* floating preview on hover (desktop) */}
          <div aria-hidden className={cx('pointer-events-none absolute top-1/2 right-[24%] hidden h-56 w-72 -translate-y-1/2 overflow-hidden transition-all duration-500 ease-[var(--ease-out-expo)] xl:block', hover === null ? 'scale-95 opacity-0' : 'scale-100 opacity-100')}>
            {CAMPAIGNS.map((c, i) => (
              <img key={c.name} src={c.image} alt="" className={cx('absolute inset-0 h-full w-full object-cover grayscale transition-opacity duration-500', hover === i ? 'opacity-100' : 'opacity-0')} />
            ))}
          </div>
        </div>

        <div className="mt-12">
          <Cta to="/strategia-politica/" variant="signal">
            Scopri le campagne
          </Cta>
        </div>
      </div>
    </section>
  )
}

/* ---------------- 03 Territori ---------------- */
function AreaTerritori() {
  const places = [
    { name: 'Comune di Ascea', to: '/marketing-territoriale/' },
    { name: 'La Rotta dei Focei', to: '/marketing-territoriale/rotta-dei-focei/' },
    { name: 'Pisciotta Borgo Vivo', to: '/marketing-territoriale/pisciotta-borgo-vivo/' },
    { name: 'Cilento Horizon', to: '/marketing-territoriale/cilento-horizon/' },
  ]
  return (
    <section id="territori" className="scroll-mt-16 bg-paper-2 pt-16 pb-24 md:pt-20 md:pb-36">
      <div className="shell">
        <div className="flex items-start justify-between">
          <Label n="03" className="text-stone">
            Area professionale
          </Label>
          <span className="t-display hidden text-[9rem] leading-none text-ink/[0.07] md:block">03</span>
        </div>
        <div className="grid-12 gap-y-6 md:-mt-12">
          <Reveal className="col-span-4 md:col-span-6 lg:col-span-7">
            <h2 className="t-h1">Marketing territoriale</h2>
          </Reveal>
          <Reveal delay={100} className="col-span-4 self-end md:col-span-2 lg:col-span-4 lg:col-start-9">
            <p className="t-lead text-stone">Identità dei luoghi, cultura, comunità e nuove traiettorie di crescita.</p>
          </Reveal>
        </div>
      </div>

      <div className="mt-12 md:mt-16 md:px-10 xl:px-14">
        <Figure src="/images/velia.jpg" alt="Elea-Velia, Porta Rosa e il paesaggio archeologico" caption="Elea-Velia — immagine di riferimento" className="mx-auto aspect-[4/3] max-w-[1328px] md:aspect-[21/9] [&_figcaption]:px-5 md:[&_figcaption]:px-0" />
      </div>

      <div className="shell grid-12 mt-16 gap-y-12 md:mt-24">
        <Reveal className="col-span-4 md:col-span-4 lg:col-span-4">
          <Prose>
            <p>Ogni territorio ha una propria storia, un'identità e un insieme di possibilità che vanno comprese prima di immaginare qualsiasi percorso di sviluppo.</p>
            <p>Il mio lavoro parte da questa lettura, per individuare una direzione capace di tenere insieme ciò che un luogo è, le aspirazioni delle comunità che lo vivono e le prospettive che può costruire.</p>
          </Prose>
        </Reveal>
        <Reveal delay={120} className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
          <p className="font-display text-[clamp(1.6rem,2.8vw,2.6rem)] leading-[1.1] tracking-[-0.01em]">
            Un luogo non cresce perché viene raccontato meglio, ma perché riesce a diventare <span className="text-signal">riconoscibile, vivibile, desiderabile</span> e capace di generare valore.
          </p>
        </Reveal>
      </div>

      <div className="shell mt-16 md:mt-20">
        <div className="flex flex-wrap gap-2">
          {places.map((p, i) => (
            <Reveal key={p.name} delay={i * 60}>
              <Link to={p.to} className="group inline-flex items-center gap-3 border border-ink/20 px-5 py-3 text-[0.9375rem] transition-colors hover:border-ink hover:bg-ink hover:text-paper">
                {p.name}
                <Arrow className="text-signal transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-12">
          <Cta to="/marketing-territoriale/" variant="solid">
            Scopri i progetti di marketing territoriale
          </Cta>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Progetti ed esperienze ---------------- */
function Progetti() {
  const [filter, setFilter] = useState<Area | 'all'>('all')
  const track = useRef<HTMLDivElement>(null)
  const list = PROJECTS.filter((p) => filter === 'all' || p.area === filter)
  const scroll = (dir: number) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('article')
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 400) + 24), behavior: 'smooth' })
  }
  const filters: [Area | 'all', string][] = [
    ['all', 'Tutti'],
    ['impresa', 'Impresa'],
    ['politica', 'Politica'],
    ['territori', 'Territori'],
  ]

  return (
    <section className="overflow-hidden bg-paper py-24 md:py-36">
      <div className="shell">
        <div className="grid-12 items-end gap-y-8">
          <div className="col-span-4 md:col-span-5 lg:col-span-6">
            <Label className="text-stone">Selezione trasversale</Label>
            <Reveal>
              <h2 className="t-h2 mt-6">Progetti ed esperienze</h2>
            </Reveal>
            <p className="t-body mt-5 max-w-md text-ink-3">Una selezione di lavori dalle tre aree, con il ruolo effettivamente svolto in ciascuno di essi.</p>
          </div>
          <div className="col-span-4 flex flex-wrap items-center justify-between gap-4 md:col-span-3 md:flex-col md:items-end lg:col-span-6 lg:flex-row lg:justify-end">
            <div role="tablist" aria-label="Filtra per area" className="flex flex-wrap gap-1">
              {filters.map(([k, l]) => (
                <button
                  key={k}
                  role="tab"
                  aria-selected={filter === k}
                  onClick={() => {
                    setFilter(k)
                    track.current?.scrollTo({ left: 0, behavior: 'smooth' })
                  }}
                  className={cx('px-3.5 py-2 text-sm transition-colors', filter === k ? 'bg-ink text-paper' : 'text-stone hover:text-ink')}
                >
                  {l}
                </button>
              ))}
            </div>
            <div className="flex gap-1">
              <button aria-label="Precedente" onClick={() => scroll(-1)} className="flex h-11 w-11 items-center justify-center border border-ink/20 transition-colors hover:border-ink hover:bg-ink hover:text-paper">
                <Arrow dir="left" />
              </button>
              <button aria-label="Successivo" onClick={() => scroll(1)} className="flex h-11 w-11 items-center justify-center border border-ink/20 transition-colors hover:border-ink hover:bg-ink hover:text-paper">
                <Arrow />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div ref={track} className="no-scrollbar mt-14 flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto px-5 pb-4 md:scroll-px-10 md:px-10 xl:scroll-px-[max(56px,calc((100vw-1328px)/2))] xl:px-[max(56px,calc((100vw-1328px)/2))]">
        {list.map((p, i) => (
          <article key={p.slug} className="page-enter w-[82vw] shrink-0 snap-start md:w-[44vw] lg:w-[30vw] xl:w-[400px]" style={{ animationDelay: `${i * 50}ms` }}>
            <Link to={p.to} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden" style={{ background: p.color }}>
                {p.image && <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover opacity-90 mix-blend-luminosity transition duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-105 group-hover:opacity-100 group-hover:mix-blend-normal" />}
                <div className="absolute inset-x-0 bottom-0 p-5 text-paper" style={{ background: `linear-gradient(to top, ${p.color} 30%, transparent)` }}>
                  <div className="t-label opacity-70">{AREAS[p.area].n} — {AREAS[p.area].short}</div>
                  <div className="mt-3 font-display text-[2.1rem] leading-none">{p.name}</div>
                  <div className="mt-2 text-sm opacity-80">{p.kicker}</div>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between text-xs text-stone">
                <span className="t-label">{p.role}</span>
                {p.year && <span>{p.year}</span>}
              </div>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-3">{p.text}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium transition-colors group-hover:text-signal">
                Approfondisci <Arrow className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ---------------- Approccio ---------------- */
function Approccio() {
  const steps = ['Contesto', 'Posizionamento', 'Racconto', 'Tono', 'Contenuti', 'Campagne', 'Crescita']
  return (
    <section className="bg-signal py-24 text-ink md:py-36">
      <div className="shell">
        <Label className="text-ink/70">Approccio</Label>
        <Reveal>
          <h2 className="t-display mt-8 max-w-[14ch] text-[clamp(3rem,8vw,8.5rem)]">Prima degli strumenti viene la direzione.</h2>
        </Reveal>
        <div className="grid-12 mt-16 gap-y-10 md:mt-24">
          <Reveal className="col-span-4 md:col-span-4 lg:col-span-5">
            <p className="t-body text-ink/80">Un sito, una campagna, un piano editoriale, una strategia social, un'identità visiva o una campagna advertising funzionano solo se rispondono a una domanda precisa:</p>
          </Reveal>
          <Reveal delay={120} className="col-span-4 md:col-span-4 lg:col-span-6 lg:col-start-7">
            <p className="font-display text-[clamp(1.8rem,3.2vw,3rem)] leading-[1.05]">che cosa deve diventare riconoscibile?</p>
          </Reveal>
        </div>

        <div className="mt-16 border-t border-ink/30 pt-6 md:mt-24">
          <p className="t-label text-ink/70">Da lì si costruisce il resto</p>
          <ol className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4 lg:grid-cols-7">
            {steps.map((s, i) => (
              <Reveal as="li" key={s} delay={i * 70} className="group">
                <span className="block text-xs text-ink/60">0{i + 1}</span>
                <span className="mt-3 block h-px w-full origin-left bg-ink/40 transition-transform duration-500 group-hover:scale-x-110" />
                <span className="mt-3 block font-display text-xl">{s}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
