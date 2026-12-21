import type { ReactNode } from 'react'
import { Link } from '../lib/router'
import { Arrow, Crumb, cx, Figure, KeyFacts, Label, Mark, NextCase, Prose, Reveal, RiseText } from '../components/ui'

const CHAPTERS = [
  { id: 'nascita', n: '01', title: 'La nascita' },
  { id: 'team', n: '02', title: 'Dalla competenza individuale al team' },
  { id: 'progetti', n: '03', title: 'La crescita dei progetti' },
  { id: 'evoluzione', n: '04', title: "Un'impresa che continua a evolversi" },
]

export default function Qcore() {
  return (
    <>
      <section className="pt-32 md:pt-44">
        <div className="shell">
          <Crumb area="impresa" current="Qcore" />
          <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
            <h1 className="t-display text-[clamp(5rem,20vw,20rem)]">
              <RiseText text="Qcore" step={60} />
            </h1>
            <Reveal delay={500} className="mb-[2vw] text-right">
              <span className="t-label block text-stone">Fondazione</span>
              <span className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-none text-signal">2022</span>
            </Reveal>
          </div>
          <div className="grid-12 mt-8 gap-y-6 border-t border-ink pt-8">
            <Reveal delay={600} className="col-span-4 md:col-span-4 lg:col-span-6">
              <p className="t-h3">Costruire un'impresa nel Cilento.</p>
            </Reveal>
            <Reveal delay={700} className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-8">
              <p className="t-body text-ink-3">Un caso imprenditoriale raccontato dal suo fondatore: la nascita di un'agenzia, la costruzione di un team, l'organizzazione e la direzione.</p>
            </Reveal>
          </div>
        </div>
        <div className="mt-14 md:mt-20 md:px-10 xl:px-14">
          <Figure src="/images/qcore-team.jpg" alt="Il team Qcore in studio" className="mx-auto aspect-[4/3] max-w-[1328px] md:aspect-[2/1] [&_figcaption]:px-5 md:[&_figcaption]:px-0" />
        </div>
      </section>

      <div className="shell relative mt-24 md:mt-36 lg:grid lg:grid-cols-12 lg:gap-6">
        {/* chapter index */}
        <aside className="hidden lg:col-span-3 lg:block">
          <nav aria-label="Capitoli" className="sticky top-28">
            <Label className="text-stone">Capitoli</Label>
            <ol className="mt-6 space-y-3 border-l border-ink/15">
              {CHAPTERS.map((c) => (
                <li key={c.id}>
                  <a href={`#${c.id}`} className="group -ml-px flex gap-3 border-l border-transparent py-1 pl-4 text-sm text-stone transition-colors hover:border-signal hover:text-ink">
                    <span className="text-signal">{c.n}</span> {c.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="lg:col-span-8 lg:col-start-5">
          <Chapter id="nascita" n="01" title="La nascita">
            <Prose>
              <p className="t-lead !text-ink">Qcore nasce nel 2022, dopo un percorso professionale che mi aveva portato dal giornalismo alle startup, fino al lavoro nel marketing e nella comunicazione per aziende strutturate.</p>
              <p>L'idea era quella di costruire nel Cilento una realtà capace di offrire competenze digitali e servizi di marketing alle imprese del territorio, senza dover necessariamente cercare altrove professionalità e organizzazione.</p>
              <p>
                Qcore è nata con l'idea di mettere al centro il branding e il posizionamento delle imprese, iniziando a operare prevalentemente come web agency, attraverso siti web, social media, advertising e contenuti digitali. Fin dai primi anni, accanto ai progetti nel Cilento, sono arrivate collaborazioni importanti con aziende strutturate anche fuori dal territorio, che hanno contribuito alla rapida crescita dell'agenzia.
              </p>
              <p>Questo sviluppo ci ha permesso di ampliare le competenze, costruire un team e dare sempre più spazio alla strategia, al branding e alla direzione dei progetti, che erano già parte della visione iniziale.</p>
            </Prose>

            {/* evolution of competences */}
            <Reveal className="mt-14 grid gap-px bg-ink/15 md:grid-cols-[1fr_auto_1fr]">
              <div className="bg-paper p-6">
                <div className="t-label text-stone">All'inizio · web agency</div>
                <ul className="mt-4 space-y-1 font-display text-xl">
                  <li>Siti web</li>
                  <li>Social media</li>
                  <li>Advertising</li>
                  <li>Contenuti digitali</li>
                </ul>
              </div>
              <div className="flex items-center justify-center bg-paper px-4 py-3 text-2xl text-signal">
                <Arrow className="rotate-90 md:rotate-0" />
              </div>
              <div className="bg-ink p-6 text-paper">
                <div className="t-label text-signal">Oggi · competenze interne</div>
                <ul className="mt-4 space-y-1 font-display text-xl">
                  <li>Branding</li>
                  <li>Comunicazione</li>
                  <li>Strategia</li>
                  <li>Sviluppo digitale</li>
                </ul>
              </div>
            </Reveal>
          </Chapter>

          <Chapter id="team" n="02" title="Dalla competenza individuale alla costruzione di un team">
            <Prose>
              <p>Uno degli aspetti più importanti del percorso di Qcore è stato passare da un'attività fortemente legata alle competenze personali a un'organizzazione capace di lavorare attraverso professionalità differenti.</p>
              <p>La costruzione del team ha richiesto scelte, investimenti e un lavoro continuo sull'organizzazione. La sfida non è stata soltanto trovare persone capaci di svolgere singole attività, ma creare le condizioni perché competenze creative, strategiche, tecniche e operative potessero lavorare insieme.</p>
            </Prose>
            <Reveal className="mt-12 bg-paper-2 p-6 md:p-10">
              <div className="t-label flex items-center gap-2 text-signal">
                <Mark /> Il mio ruolo
              </div>
              <p className="mt-4 text-ink-3">In questo percorso il mio ruolo si è progressivamente concentrato su:</p>
              <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                {['Direzione aziendale', 'Rapporto con i clienti', 'Sviluppo commerciale', 'Strategia', 'Coordinamento del lavoro'].map((r) => (
                  <li key={r} className="border-t border-ink/15 py-3 font-display text-2xl">
                    {r}
                  </li>
                ))}
              </ul>
            </Reveal>
          </Chapter>

          <Chapter id="progetti" n="03" title="La crescita dei progetti">
            <Prose>
              <p>Negli anni Qcore ha lavorato con imprese di settori differenti, realtà dell'ospitalità, brand del retail, aziende B2B ed enti pubblici.</p>
              <p>I progetti per Approdo Resort, Perla Detersivi, Realizzazioni La Bottega e altri clienti hanno contribuito a far crescere l'esperienza dell'agenzia in mercati diversi.</p>
              <p>Parallelamente sono arrivati progetti territoriali e istituzionali, con esigenze differenti rispetto alla comunicazione aziendale e una maggiore complessità organizzativa.</p>
            </Prose>
            <Reveal className="mt-10 border-l-2 border-signal pl-6 md:pl-8">
              <p className="font-display text-[clamp(1.4rem,2.2vw,2rem)] leading-[1.15]">
                Non sono tutti lavori che ho sviluppato personalmente nelle singole componenti creative e operative. Sono il risultato di un percorso collettivo, nel quale il mio compito è stato costruire e dirigere una struttura capace di seguirli.
              </p>
            </Reveal>
          </Chapter>
        </div>
      </div>

      {/* gallery of representative projects */}
      <section className="mt-8 bg-ink py-20 text-paper md:py-28">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Label className="text-paper/50">Progetti rappresentativi</Label>
              <h2 className="t-h2 mt-5">Alcuni lavori di Qcore</h2>
            </div>
            <p className="max-w-sm text-sm text-paper/55">Una selezione, non un portfolio completo dell'agenzia. Materiali dell'identità e dei lavori Qcore da integrare.</p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-12">
            {[
              { name: 'Approdo Resort & Thalasso Spa', scope: 'Ospitalità e marketing continuativo', span: 'md:col-span-7 aspect-[16/10]', img: '/images/approdoresort_thalasso_spa.webp', alt: 'Terrazza con lettini affacciata sul mare di Approdo Resort' },
              { name: 'Perla Detersivi', scope: 'Branding e comunicazione GDO', span: 'md:col-span-5 aspect-[16/10] md:aspect-auto', img: '/images/perla_detersivi.webp', alt: 'Logo Perla e mascotte su sfondo blu' },
              { name: 'Realizzazioni La Bottega', scope: 'Impresa B2B e allestimenti', span: 'md:col-span-4 aspect-[4/3] md:aspect-[4/5] lg:aspect-[4/3]' },
              { name: 'Maiora S.p.A. SB / Cilento Shopping Park', scope: 'Distribuzione e centri commerciali', span: 'md:col-span-4 aspect-[4/3] md:aspect-[4/5] lg:aspect-[4/3]' },
              { name: 'Comune di Ascea', scope: 'Comunicazione istituzionale', span: 'md:col-span-4 aspect-[4/3] md:aspect-[4/5] lg:aspect-[4/3]' },
            ].map((g: { name: string; scope: string; span: string; img?: string; alt?: string; to?: string }, i) => (
              <Reveal key={g.name} delay={i * 60} className={cx('relative overflow-hidden', g.span)}>
                {g.img && g.to ? (
                  <Link to={g.to} className="group absolute inset-0 block">
                    <img src={g.img} alt="" loading="lazy" className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
                    <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-ink/80 to-transparent p-5 font-display text-2xl">
                      {g.name} <Arrow className="text-signal transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                ) : g.img ? (
                  <div className="absolute inset-0">
                    <img src={g.img} alt={g.alt ?? ''} loading="lazy" className="h-full w-full object-cover" />
                    <span className="absolute inset-x-0 bottom-0 block bg-gradient-to-t from-ink/80 to-transparent p-5">
                      <span className="block font-display text-2xl">{g.name}</span>
                      <span className="mt-2 block text-sm text-paper/70">{g.scope}</span>
                    </span>
                  </div>
                ) : (
                  <div className="absolute inset-0 flex flex-col justify-between bg-ink-2 p-5">
                    <span className="t-label text-paper/35">Materiale da inserire</span>
                    <span>
                      <span className="block font-display text-2xl text-paper/80">{g.name}</span>
                      <span className="mt-2 block text-sm text-paper/50">{g.scope}</span>
                    </span>
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="shell mt-24 md:mt-36 lg:grid lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-8 lg:col-start-5">
          <Chapter id="evoluzione" n="04" title="Un'impresa che continua a evolversi">
            <Prose>
              <p>Costruire Qcore nel Cilento ha significato confrontarsi con un mercato relativamente piccolo, nel quale la domanda di servizi evoluti di marketing e la capacità di investimento delle imprese sono diverse da quelle dei grandi centri.</p>
              <p>La crescita dell'agenzia ha quindi richiesto anche di interrogarsi sul mercato di riferimento, sul posizionamento dei servizi e sulla necessità di ampliare progressivamente il territorio nel quale operare.</p>
              <p className="t-lead !text-ink">Qcore continua a essere un progetto imprenditoriale in evoluzione. Il suo percorso racconta la possibilità di costruire competenze e organizzazione partendo dal Cilento, ma anche la necessità di mettere continuamente in discussione modelli, strumenti e scelte per sostenere la crescita.</p>
            </Prose>
          </Chapter>
          <div className="pb-24 md:pb-36">
            <KeyFacts
              items={[
                ['Fondazione', '2022'],
                ['Territorio', 'Cilento'],
                ['Settori', 'Ospitalità, retail, B2B, enti pubblici, progetti territoriali e istituzionali'],
                ['Ruolo', 'Fondatore · direzione aziendale, clienti, sviluppo commerciale, strategia e coordinamento'],
              ]}
            />
            <a href="#" className="group mt-10 inline-flex items-center gap-3 text-sm text-stone hover:text-ink">
              Visita il sito di Qcore <Arrow dir="up-right" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>

      <NextCase current="/imprese/qcore/" />
    </>
  )
}

function Chapter({ id, n, title, children }: { id: string; n: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 pb-20 md:pb-28">
      <Reveal>
        <div className="t-label text-signal">Capitolo {n}</div>
        <h2 className="t-h2 mt-5 mb-10 max-w-[18ch]">{title}</h2>
      </Reveal>
      <Reveal delay={100}>{children}</Reveal>
    </section>
  )
}
