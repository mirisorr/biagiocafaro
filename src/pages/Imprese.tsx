import { Link } from '../lib/router'
import PageIntro from '../components/PageIntro'
import { Arrow, Cta, Figure, Label, Prose, Reveal } from '../components/ui'

const PATHS = [
  { n: 'A', name: 'Qcore', note: "L'agenzia fondata nel 2022", to: '/imprese/qcore/' },
  { n: 'B', name: 'Elaion', note: 'Il progetto di ospitalità ad Ascea Paese', to: '/imprese/elaion/' },
  { n: 'C', name: "Consulenza e sviluppo d'impresa", note: 'Affiancamento alle aziende', to: '/imprese/consulenza-sviluppo-impresa/' },
]

const HISTORY = [
  { label: 'Prima di Qcore', names: ['Nola Ferramenta', 'In Reception', "A Figlia d'o Marenaro", 'Tripmedic', 'Farmacia San Vito'] },
  { label: "Con Qcore", names: ['Approdo Resort', 'Perla Detersivi', 'Maiora SPA SB', 'Vespucci'] },
  { label: 'Con Alab Agency', names: ['Pomilia', 'Pasta Antonio Amato', 'Acqua Santo Stefano', 'Trucillo', 'Amaro Silano', 'La Tramontina'] },
]

export default function Imprese() {
  return (
    <>
      <PageIntro
        area="impresa"
        title="Impresa e posizionamento"
        lines={['Impresa e', 'posizionamento']}
        subtitle="Branding, strategia, crescita e direzione."
        aside={<p className="t-body text-ink-3">La prima scelta che un'impresa deve fare è capire chi è, cosa vuole diventare e quale spazio intende occupare nel proprio mercato. Da qui nasce il posizionamento, che dovrebbe orientare ogni decisione successiva, dalla costruzione dell'offerta fino al modo in cui l'azienda comunica.</p>}
      />

      {/* Sub-index */}
      <nav aria-label="Percorsi" className="shell">
        <div className="grid border-t border-ink md:grid-cols-3">
          {PATHS.map((p, i) => (
            <Reveal key={p.to} delay={i * 80}>
              <Link to={p.to} className="group flex h-full flex-col justify-between gap-10 border-b border-ink/15 py-6 md:border-b-0 md:border-l md:px-6 md:py-8 md:first:border-l-0 md:first:pl-0">
                <span className="t-label flex justify-between text-stone">
                  <span>Percorso {p.n}</span>
                  <Arrow className="text-base transition-transform group-hover:translate-x-1 group-hover:text-signal" />
                </span>
                <span>
                  <span className="block font-display text-3xl leading-none transition-colors group-hover:text-signal">{p.name}</span>
                  <span className="mt-2 block text-sm text-stone">{p.note}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </nav>

      <section className="py-24 md:py-36">
        <div className="shell grid-12 gap-y-10">
          <Reveal className="col-span-4 md:col-span-8 lg:col-span-6">
            <p className="font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.08]">
              Di strategia e posizionamento si parla continuamente. Eppure, troppo spesso, tutto si riduce a qualche contenuto sui social, a una campagna pubblicitaria o all'ultimo trend da seguire.
            </p>
          </Reveal>
          <Reveal delay={120} className="col-span-4 md:col-span-6 md:col-start-3 lg:col-span-5 lg:col-start-8">
            <Prose>
              <p>Si finisce così per rincorrere ciò che fanno gli altri, perdendo di vista l'identità dell'impresa e la direzione che dovrebbe guidarne la crescita.</p>
              <p>
                <strong>È su questa direzione che concentro il mio lavoro.</strong> Un approccio che applico innanzitutto alle attività imprenditoriali che ho costruito e che porto anche nelle aziende che affianco, contribuendo a definirne il posizionamento, le scelte di marketing e i percorsi di sviluppo.
              </p>
            </Prose>
          </Reveal>
        </div>
      </section>

      {/* Qcore */}
      <section className="pb-24 md:pb-36">
        <div className="grid items-end gap-y-10 lg:grid-cols-12 lg:gap-x-6">
          <Figure src="/images/qcore-team.jpg" alt="Il team Qcore al lavoro" caption="Qcore, il team — immagine di riferimento" className="aspect-[4/3] lg:col-span-7 [&_figcaption]:px-5 md:[&_figcaption]:px-10 lg:[&_figcaption]:px-14" />
          <div className="shell lg:col-span-5 lg:max-w-none lg:pr-14 lg:pl-6">
            <Label n="A" className="text-stone">
              Impresa propria · dal 2022
            </Label>
            <Reveal>
              <h2 className="t-h2 mt-6">Qcore</h2>
              <p className="t-lead mt-3 text-stone">Costruire e far crescere un'agenzia nel Cilento.</p>
            </Reveal>
            <Reveal delay={100} className="mt-8">
              <Prose>
                <p>Qcore è l'agenzia che ho fondato e sviluppato nel Cilento. Nata lavorando prevalentemente sui servizi digitali, nel tempo è cresciuta fino a diventare una struttura con competenze interne nel branding, nella comunicazione, nella strategia e nello sviluppo digitale.</p>
                <p>Il percorso di Qcore racconta non soltanto l'evoluzione di un'agenzia, ma anche la costruzione di un'impresa: la scelta delle persone, l'organizzazione del lavoro, la relazione con i clienti e la necessità di adattarsi a un mercato che cambia.</p>
              </Prose>
            </Reveal>
            <div className="mt-10">
              <Cta to="/imprese/qcore/">Scopri il progetto Qcore</Cta>
            </div>
          </div>
        </div>
      </section>

      {/* Elaion */}
      <section className="bg-elaion py-24 text-paper md:py-36">
        <div className="shell grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <Label n="B" className="text-paper/60">
              Impresa propria · ospitalità
            </Label>
            <Reveal>
              <h2 className="t-h2 mt-6">Elaion</h2>
              <p className="t-lead mt-3 text-paper/70">Dall'idea imprenditoriale alla costruzione di un progetto di ospitalità.</p>
            </Reveal>
            <Reveal delay={100} className="mt-8">
              <Prose className="text-paper/75 [&_strong]:text-paper">
                <p>Elaion nasce ad Ascea Paese, nel territorio dell'antica Elea-Velia, da un progetto di recupero e trasformazione di un vecchio frantoio.</p>
                <p>
                  <strong>Ho seguito in prima persona</strong> la costruzione dell'idea imprenditoriale, il concept, il posizionamento, la definizione dell'offerta e la commercializzazione. Un'esperienza che mi permette di applicare le competenze di marketing a un'attività di cui conosco anche la gestione quotidiana, gli investimenti, le scelte di prezzo e il rapporto con il mercato.
                </p>
              </Prose>
            </Reveal>
            <div className="mt-10">
              <Cta to="/imprese/elaion/" variant="light">
                Scopri il progetto Elaion
              </Cta>
            </div>
          </div>
          <div className="col-span-4 grid grid-cols-5 gap-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <Figure src="/images/elaion.jpg" alt="Ambienti del frantoio recuperato" className="col-span-5 aspect-[3/2]" />
            <Figure src="/images/elaion-spa.jpg" alt="Suite SPA in pietra" className="col-span-2 aspect-[4/5]" />
            <div className="col-span-3 flex flex-col justify-end border-t border-paper/25 pt-4">
              <span className="t-label text-paper/50">Elea-Velia</span>
              <p className="mt-3 text-sm leading-relaxed text-paper/75">Il nome e il concept partono dal rapporto con il territorio dell'antica Elea e dalla memoria dell'edificio, un antico frantoio.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Consulenza */}
      <section className="bg-paper-2 py-24 md:py-36">
        <div className="shell grid-12 gap-y-12">
          <Figure src="/images/consulenza.jpg" alt="Lavoro di consulenza strategica su documenti e analisi" caption="Consulenza — immagine di riferimento" className="col-span-4 aspect-[4/3] md:col-span-8 lg:col-span-6" />
          <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8">
            <Label n="C" className="text-stone">
              Al fianco delle aziende
            </Label>
            <Reveal>
              <h2 className="t-h2 mt-6">Consulenza e sviluppo d'impresa</h2>
              <p className="t-lead mt-3 text-stone">Strategia, organizzazione e affiancamento alle aziende.</p>
            </Reveal>
            <Reveal delay={100} className="mt-8">
              <Prose>
                <p>Accanto ai progetti imprenditoriali negli anni ho sviluppato un percorso di consulenza con aziende e organizzazioni che operano in settori diversi.</p>
                <p>Da Farmacia San Vito a Confartigianato Salerno, da Nola Ferramenta a In Reception, il mio intervento ha assunto forme differenti in base alle esigenze dei singoli progetti, dalla consulenza strategica al coordinamento delle attività di marketing, fino al coinvolgimento delle competenze operative di Qcore.</p>
              </Prose>
            </Reveal>
            <div className="mt-10">
              <Cta to="/imprese/consulenza-sviluppo-impresa/" variant="solid">
                Scopri le esperienze di consulenza
              </Cta>
            </div>
          </div>
        </div>
      </section>

      {/* Casi e percorsi */}
      <section className="py-24 md:py-36">
        <div className="shell">
          <div className="grid-12 gap-y-8">
            <div className="col-span-4 md:col-span-3 lg:col-span-4">
              <Label className="text-stone">Casi e percorsi</Label>
            </div>
            <Reveal className="col-span-4 md:col-span-5 lg:col-span-8">
              <p className="t-h3">
                Negli anni il lavoro sull'impresa ha attraversato settori diversi: <span className="text-stone">retail, food, hospitality, turismo, servizi, GDO e gruppi imprenditoriali.</span>
              </p>
            </Reveal>
          </div>
          <div className="mt-16 grid gap-12 border-t border-ink pt-10 md:grid-cols-3 md:gap-8">
            {HISTORY.map((h, i) => (
              <Reveal key={h.label} delay={i * 100}>
                <div className="t-label text-signal">{h.label}</div>
                <ul className="mt-6 space-y-2">
                  {h.names.map((n) => (
                    <li key={n} className="font-display text-[1.6rem] leading-tight text-ink">
                      {n}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
          <div className="grid-12 mt-14 gap-y-6 text-sm leading-relaxed text-stone">
            <p className="col-span-4 md:col-span-4">Prima di Qcore ho seguito progetti per queste realtà. Alcune di queste esperienze sono successivamente confluite nel lavoro dell'agenzia.</p>
            <p className="col-span-4 md:col-span-4">Nel percorso con Alab Agency ho lavorato su progetti e brand strutturati, maturando esperienza nelle dinamiche di comunicazione e marketing di imprese già consolidate.</p>
          </div>
        </div>
      </section>
    </>
  )
}
