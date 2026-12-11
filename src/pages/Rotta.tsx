import ImageHero from '../components/ImageHero'
import { Figure, KeyFacts, Label, NextCase, Placeholder, Prose, Reveal } from '../components/ui'

const ROUTE = [
  { name: 'Elea-Velia', note: 'Ascea · Cilento', home: true },
  { name: 'Focea', note: 'Associazione internazionale' },
  { name: 'Aleria', note: 'Associazione internazionale' },
  { name: 'Saronikos', note: 'Associazione internazionale' },
  { name: "L'Escala", note: 'Associazione internazionale' },
  { name: 'Marsiglia', note: 'Relazioni in sviluppo' },
]

export default function Rotta() {
  return (
    <>
      <ImageHero src="/images/velia.jpg" alt="Porta Rosa e il parco archeologico di Elea-Velia" area="territori" current="La Rotta dei Focei" title="La Rotta dei Focei" overlay="rgba(15,58,85,.85)">
        <p className="t-h3 max-w-3xl">Un progetto culturale e internazionale tra Elea-Velia e il Mediterraneo.</p>
      </ImageHero>

      <section className="py-24 md:py-36">
        <div className="shell grid-12 gap-y-12">
          <Reveal className="col-span-4 md:col-span-8 lg:col-span-7">
            <p className="font-display text-[clamp(1.8rem,3.4vw,3.2rem)] leading-[1.06]">
              La Rotta dei Focei nasce per riportare Ascea, Elea-Velia e il Cilento dentro una rete culturale più ampia: <span className="text-focei">quella delle città e dei territori legati alla storia dei Focei nel Mediterraneo.</span>
            </p>
          </Reveal>
          <Reveal delay={100} className="col-span-4 md:col-span-6 md:col-start-3 lg:col-span-4 lg:col-start-9 lg:pt-3">
            <Prose>
              <p>Il progetto ha portato alla nascita di un'associazione internazionale con realtà legate a Focea, Aleria, Saronikos, L'Escala e allo sviluppo di relazioni con Marsiglia e altri luoghi della rotta focea.</p>
            </Prose>
          </Reveal>
        </div>

        {/* The route */}
        <div className="shell mt-20">
          <Label className="text-stone">La rotta</Label>
          <ol className="relative mt-10 grid gap-10 xl:grid-cols-6 xl:gap-4">
            <span aria-hidden className="absolute top-[7px] right-0 left-0 hidden border-t border-dashed border-focei/50 xl:block" />
            <span aria-hidden className="absolute top-0 bottom-0 left-[7px] border-l border-dashed border-focei/50 xl:hidden" />
            {ROUTE.map((r, i) => (
              <Reveal as="li" key={r.name} delay={i * 90} className="relative pl-10 xl:pl-0">
                <span className={`absolute top-0 left-0 block h-3.5 w-3.5 ${r.home ? 'bg-signal' : 'border-2 border-focei bg-paper'}`} />
                <div className="xl:pt-10">
                  <span className="text-xs text-stone">0{i + 1}</span>
                  <p className="mt-2 font-display text-3xl leading-none xl:text-[2.2rem]">{r.name}</p>
                  <p className="t-label mt-3 text-stone">{r.note}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-paper-2 py-24 md:py-36">
        <div className="shell">
          <Label className="text-stone">Eventi istituzionali e culturali</Label>
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-6">
            {[
              ['Maschio Angioino, Napoli', 'Con la partecipazione del Comune di Napoli.', 'Fotografie dell’incontro al Maschio Angioino'],
              ['Fondazione Alario', 'Con il coinvolgimento del Parco Archeologico di Paestum e Velia.', 'Fotografie dell’appuntamento alla Fondazione Alario'],
            ].map(([t, d, ph], i) => (
              <Reveal key={t} delay={i * 100}>
                <Placeholder label={ph} className="aspect-[4/3]" />
                <h3 className="t-h3 mt-6">{t}</h3>
                <p className="mt-2 text-ink-3">{d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-20 max-w-4xl">
            <p className="font-display text-[clamp(1.6rem,2.8vw,2.6rem)] leading-[1.1]">Non un semplice racconto turistico, ma un progetto di marketing territoriale e culturale costruito su identità, storia, relazioni internazionali e nuove traiettorie di sviluppo.</p>
          </Reveal>
        </div>
      </section>

      {/* STS Bodrum */}
      <section className="bg-focei py-24 text-paper md:py-36">
        <div className="shell grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <div className="group relative">
              <Figure src="/images/bodrum.jpg" alt="Una nave scuola ormeggiata in porto" className="[&>div]:aspect-[16/10]" />
              <button type="button" className="absolute inset-0 flex items-center justify-center" aria-label="Video STS Bodrum (da inserire)">
                <span className="flex h-20 w-20 items-center justify-center bg-signal text-paper transition-transform duration-500 group-hover:scale-110">
                  <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor" aria-hidden>
                    <path d="M7 4l13 8-13 8z" />
                  </svg>
                </span>
              </button>
              <span className="t-label absolute bottom-4 left-4 text-paper/80">Video Bodrum · da inserire</span>
            </div>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-4 lg:col-start-9">
            <Label className="text-paper/60">Relazioni nel Mediterraneo</Label>
            <h2 className="t-h2 mt-6">La STS Bodrum</h2>
            <Prose className="mt-8 text-paper/75">
              <p>Tra le iniziative nate dalle relazioni internazionali sviluppate attraverso il progetto rientra anche l'arrivo nel Cilento della nave scuola turca STS Bodrum, impegnata nel tour internazionale Ocean Wonders, promosso dalle Nazioni Unite nell'ambito della Conferenza ONU sugli Oceani.</p>
              <p>Un percorso avviato con un incontro al Consolato turco di Istanbul e concretizzatosi in tre giornate dedicate al dialogo culturale, alla tutela del Mediterraneo e alla valorizzazione del patrimonio archeologico.</p>
            </Prose>
            <div className="mt-8 grid grid-cols-3 border-t border-paper/25">
              {['Acciaroli', 'Ascea', 'Velia'].map((p, i) => (
                <div key={p} className="border-r border-paper/25 py-4 pr-2 last:border-r-0 [&:not(:first-child)]:pl-3">
                  <span className="text-xs text-paper/50">Giorno {i + 1}</span>
                  <p className="mt-1 font-display text-xl">{p}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="shell grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <Label className="text-stone">Con Qcore</Label>
            <Reveal>
              <p className="t-h3 mt-6">Abbiamo curato la parte comunicativa e operativa del progetto.</p>
            </Reveal>
            <ul className="mt-8 flex flex-wrap gap-2">
              {['Identità visiva', 'Materiali grafici', 'Eventi', 'Supporto logistico', 'Contenuti', 'Comunicazione', 'Coordinamento delle attività'].map((x) => (
                <li key={x} className="border border-ink/20 px-3 py-1.5 text-sm">
                  {x}
                </li>
              ))}
            </ul>
            <p className="mt-10 text-ink-3">La Rotta dei Focei rappresenta bene il modo in cui intendiamo il marketing territoriale: partire da un'identità forte, darle una forma contemporanea e costruire relazioni capaci di rendere un territorio più riconoscibile.</p>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <KeyFacts
              items={[
                ['Ambito', 'Marketing territoriale e culturale'],
                ['Territori coinvolti', 'Ascea, Elea-Velia, Cilento, Mediterraneo'],
                ['Relazioni internazionali', "Focea, Aleria, Saronikos, L'Escala, Marsiglia"],
                ['Eventi', 'Maschio Angioino di Napoli, Fondazione Alario'],
                ['Partner e interlocutori', 'Comune di Napoli, Parco Archeologico di Paestum e Velia, realtà della rotta focea'],
                ['Ruolo Qcore', 'Comunicazione, grafica, eventi, logistica, contenuti e coordinamento operativo'],
              ]}
            />
          </div>
        </div>
      </section>

      <NextCase current="/marketing-territoriale/rotta-dei-focei/" />
    </>
  )
}
