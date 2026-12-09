import ImageHero from '../components/ImageHero'
import { Arrow, Figure, Label, Mark, NextCase, Placeholder, Prose, Reveal } from '../components/ui'

const WORK = ['Trasformazione degli spazi', 'Definizione del prodotto', 'Concept', 'Identità', 'Posizionamento', 'Prezzi', 'Commercializzazione']

export default function Elaion() {
  return (
    <>
      <ImageHero src="/images/elaion.jpg" alt="Gli ambienti in pietra del frantoio recuperato" area="impresa" current="Elaion" title="Elaion" overlay="rgba(48,47,28,.8)">
        <div className="grid gap-6 md:grid-cols-2">
          <p className="t-h3">Dall'idea imprenditoriale al mercato.</p>
          <p className="t-label self-end text-paper/70 md:text-right">Ascea Paese · Elea-Velia · Apertura estate 2026</p>
        </div>
      </ImageHero>

      <section className="py-24 md:py-36">
        <div className="shell grid-12 gap-y-12">
          <Reveal className="col-span-4 md:col-span-8 lg:col-span-8">
            <p className="font-display text-[clamp(1.8rem,3.6vw,3.4rem)] leading-[1.06]">
              L'obiettivo non era semplicemente aprire una nuova struttura ricettiva, <span className="text-elaion">ma costruire un prodotto capace di distinguersi</span> all'interno dell'offerta turistica locale.
            </p>
          </Reveal>
          <Reveal delay={100} className="col-span-4 md:col-span-5 md:col-start-4 lg:col-span-4 lg:col-start-9 lg:row-start-2">
            <Prose>
              <p>Elaion nasce ad Ascea Paese, nel territorio dell'antica Elea-Velia, da un progetto imprenditoriale che unisce il recupero di un vecchio frantoio alla realizzazione di un'esperienza di ospitalità contemporanea.</p>
              <p>A differenza dei progetti sviluppati per i clienti, in Elaion queste scelte riguardano direttamente un'attività nella quale sono coinvolto anche dal punto di vista imprenditoriale.</p>
            </Prose>
          </Reveal>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:row-start-2">
            <Label className="text-stone">Il progetto ha richiesto lavoro contemporaneo su</Label>
            <ol className="mt-6 grid grid-cols-2 gap-px bg-ink/15 sm:grid-cols-3 lg:grid-cols-4">
              {WORK.map((w, i) => (
                <Reveal as="li" key={w} delay={i * 50} className="flex min-h-32 flex-col justify-between bg-paper p-4 md:min-h-40 md:p-5">
                  <span className="text-xs text-signal">0{i + 1}</span>
                  <span className="font-display text-lg leading-tight md:text-xl">{w}</span>
                </Reveal>
              ))}
              <li className="flex items-center justify-center bg-elaion p-4 text-paper">
                <Mark className="!h-3 !w-3" />
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Elea-Velia */}
      <section className="bg-paper-2 py-24 md:py-36">
        <div className="shell grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <Label className="text-stone">Concept</Label>
            <Reveal>
              <h2 className="t-h2 mt-6">Il rapporto con Elea-Velia</h2>
            </Reveal>
            <Reveal delay={100} className="mt-8">
              <Prose>
                <p>La scelta del nome e la costruzione del concept sono partite dal rapporto con il territorio.</p>
                <p>Elaion richiama il mondo dell'antica Elea e il patrimonio culturale legato alla scuola filosofica eleatica, intrecciandosi con la storia dell'edificio che ospita la struttura, un antico frantoio. Un legame tra identità del territorio e memoria del luogo che ha contribuito alla costruzione del concept e del posizionamento della struttura.</p>
              </Prose>
            </Reveal>
            <Reveal delay={150} className="mt-10">
              <p className="t-label text-stone">La filosofia e la storia del luogo entrano nel progetto attraverso</p>
              <ul className="mt-4 border-t border-ink/15">
                {['Il naming', 'La denominazione degli ambienti', "Il modo in cui viene presentata l'esperienza"].map((x) => (
                  <li key={x} className="border-b border-ink/15 py-3 font-display text-xl">
                    {x}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Figure src="/images/velia.jpg" alt="Il parco archeologico di Elea-Velia" caption="Elea-Velia — immagine di riferimento" className="col-span-4 aspect-[4/5] md:col-span-6 md:col-start-3 lg:col-span-6 lg:col-start-7" />
        </div>
      </section>

      {/* Product */}
      <section className="bg-ink py-24 text-paper md:py-36">
        <div className="shell">
          <div className="grid-12 gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <Label className="text-paper/50">Il prodotto</Label>
              <Reveal>
                <h2 className="t-h2 mt-6">Dall'idea al mercato</h2>
              </Reveal>
            </div>
            <Reveal delay={100} className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8">
              <Prose className="text-paper/70 [&_strong]:text-paper">
                <p>Elaion nasce dall'analisi del mercato dell'ospitalità locale e dalla volontà di rispondere a una domanda che non trovava ancora un'offerta adeguata sul territorio.</p>
                <p>
                  Da qui la scelta di costruire una struttura con un posizionamento preciso, puntando su un'esperienza di soggiorno di livello superiore, con la <strong>Suite SPA come elemento distintivo dell'offerta</strong>.
                </p>
              </Prose>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-12">
            <Figure src="/images/elaion-spa.jpg" alt="La Suite SPA" caption="Suite SPA — immagine di riferimento" className="md:col-span-5 md:row-span-2 [&>div]:aspect-[4/5] [&_figcaption]:text-paper/50" />
            <Figure src="/images/elaion.jpg" alt="Una camera ricavata negli ambienti del frantoio" caption="Camere — immagine di riferimento" className="md:col-span-7 [&>div]:aspect-[16/10] [&_figcaption]:text-paper/50" />
            <div className="grid grid-cols-2 gap-4 md:col-span-7">
              <Placeholder tone="ink" label="Servizi" className="aspect-[4/3]" />
              <Placeholder tone="ink" label="Dettagli" className="aspect-[4/3]" />
            </div>
          </div>

          <Reveal className="mt-16 max-w-3xl">
            <p className="t-lead text-paper/85">
              Il lavoro sul posizionamento ha accompagnato tutte le fasi del progetto, dalla definizione degli ambienti e dei servizi fino alla costruzione dell'offerta commerciale. <span className="text-signal">Le scelte di marketing hanno quindi inciso direttamente sul prodotto che abbiamo realizzato.</span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Evolution */}
      <section className="py-24 md:py-36">
        <div className="shell grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <Label className="text-stone">Mercato</Label>
            <Reveal>
              <h2 className="t-h2 mt-6">Un progetto in continua evoluzione</h2>
            </Reveal>
            <Reveal delay={100} className="mt-8">
              <Prose>
                <p>Con l'apertura nell'estate del 2026, Elaion ha iniziato a confrontarsi con il mercato reale. Ma la realizzazione della struttura rappresenta soltanto il punto di partenza di un percorso che richiede un lavoro continuo sul posizionamento, sull'offerta e sulla commercializzazione.</p>
              </Prose>
            </Reveal>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <ol className="relative border-l border-ink/20 pl-8">
              {[
                ['Estate 2026', "Apertura e primo confronto con il mercato reale"],
                ['Obiettivo', "Consolidare l'identità di Elaion"],
                ['Obiettivo', "Migliorare ed elevare progressivamente l'esperienza offerta"],
                ['Obiettivo', 'Sviluppare nuovi servizi'],
                ['Obiettivo', 'Accompagnare la crescita con scelte di marketing, investimenti e attività commerciali coerenti con il posizionamento'],
              ].map(([k, v], i) => (
                <Reveal as="li" key={v} delay={i * 70} className="relative pb-8 last:pb-0">
                  <span className={`absolute top-1.5 -left-[37px] h-2.5 w-2.5 ${i === 0 ? 'bg-signal' : 'border border-ink/40 bg-paper'}`} />
                  <span className="t-label text-stone">{k}</span>
                  <p className="mt-2 font-display text-xl leading-snug md:text-2xl">{v}</p>
                </Reveal>
              ))}
            </ol>
            <div className="mt-12 border border-dashed border-ink/25 p-5 text-sm text-stone">Spazio per risultati aggregati di lancio, prenotazioni e andamento, da inserire quando disponibili. Nessun dato economico riservato.</div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="pb-24 md:pb-36">
        <div className="shell">
          <Label className="text-stone">Gallery</Label>
          <div className="no-scrollbar mt-8 flex snap-x gap-4 overflow-x-auto pb-2">
            <Figure src="/images/elaion.jpg" alt="Ambienti" className="w-[78vw] shrink-0 snap-start md:w-[40vw] [&>div]:aspect-[4/5]" />
            <Figure src="/images/elaion-spa.jpg" alt="Suite SPA" className="w-[78vw] shrink-0 snap-start md:w-[40vw] [&>div]:aspect-[4/5]" />
            <Placeholder label="Esterni — fotografia della struttura" className="aspect-[4/5] w-[78vw] shrink-0 snap-start md:w-[40vw]" />
            <Placeholder label="Dettagli del frantoio" className="aspect-[4/5] w-[78vw] shrink-0 snap-start md:w-[40vw]" />
          </div>
          <a href="#" className="group mt-12 inline-flex items-center gap-3 text-sm text-stone hover:text-ink">
            Il sito di Elaion <Arrow dir="up-right" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </section>

      <NextCase current="/imprese/elaion/" />
    </>
  )
}
