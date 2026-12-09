import PageIntro from '../components/PageIntro'
import { Cta, Figure, Label, NextCase, Placeholder, Prose, Reveal, RoleSplit } from '../components/ui'

const INDEX = [
  { id: 'san-vito', name: 'Farmacia San Vito', years: '2022 — 2024' },
  { id: 'confartigianato', name: 'Confartigianato Salerno', years: '2020 — 2021' },
  { id: 'nola', name: 'Nola Ferramenta', years: '2020 — 2021' },
  { id: 'in-reception', name: 'In Reception', years: '2016 — 2017' },
]

export default function Consulenza() {
  return (
    <>
      <PageIntro
        area="impresa"
        current="Consulenza"
        title="Consulenza e sviluppo d'impresa"
        lines={['Consulenza e', "sviluppo d'impresa"]}
        subtitle="Affiancare le aziende nelle scelte di marketing e organizzazione."
        aside={<p className="t-lead">Il mio lavoro con le imprese non è iniziato con Qcore, ma molto tempo prima.</p>}
      />

      <section className="pb-24 md:pb-36">
        <div className="shell grid-12 gap-y-12">
          <Figure src="/images/consulenza.jpg" alt="Lavoro di consulenza" caption="Al lavoro con le aziende — immagine di riferimento" className="col-span-4 md:col-span-8 lg:col-span-7 [&>div]:aspect-[16/11]" />
          <div className="col-span-4 md:col-span-8 lg:col-span-4 lg:col-start-9">
            <Prose>
              <p>Negli anni ho affiancato aziende e organizzazioni in momenti differenti del loro percorso, lavorando sulla strategia, sul posizionamento, sullo sviluppo di progetti digitali e, in alcuni casi, sull'organizzazione delle attività necessarie a realizzarli.</p>
              <p>Quello che accomuna questi percorsi è la necessità di comprendere prima di tutto il contesto nel quale opera l'impresa, le sue priorità e le risorse effettivamente disponibili.</p>
            </Prose>
            <div className="mt-10">
              <p className="t-label text-stone">Ogni esperienza ha avuto caratteristiche diverse</p>
              <ul className="mt-4 border-t border-ink/15">
                {['Consulente in prima persona', 'All’interno di strutture già organizzate', 'Rapporto sviluppato poi attraverso Qcore'].map((x, i) => (
                  <li key={x} className="flex gap-4 border-b border-ink/15 py-3">
                    <span className="pt-1 text-xs text-signal">0{i + 1}</span>
                    <span className="font-display text-lg">{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="shell mt-20 md:mt-28">
          <Reveal className="max-w-4xl">
            <p className="font-display text-[clamp(1.7rem,3.2vw,3rem)] leading-[1.08]">
              Una consulenza ha senso quando contribuisce a prendere decisioni migliori e a trasformarle in attività concrete. <span className="text-stone">Non può limitarsi alla produzione di un documento strategico.</span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Index */}
      <nav aria-label="Esperienze" className="shell">
        <div className="grid grid-cols-2 border-t border-ink md:grid-cols-4">
          {INDEX.map((x) => (
            <a key={x.id} href={`#${x.id}`} className="group border-b border-ink/15 py-5 pr-4 transition-colors hover:text-signal md:border-b-0">
              <span className="block text-xs text-stone">{x.years}</span>
              <span className="mt-2 block font-display text-xl leading-tight">{x.name}</span>
            </a>
          ))}
        </div>
      </nav>

      {/* Farmacia San Vito — featured */}
      <section id="san-vito" className="mt-16 scroll-mt-16 bg-sanvito py-24 text-paper md:mt-24 md:py-36">
        <div className="shell">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <Label n="01" className="text-paper/60">
              Caso principale
            </Label>
            <span className="text-sm text-paper/60">2022 — 2024</span>
          </div>
          <Reveal>
            <h2 className="t-h1 mt-8">Farmacia San Vito</h2>
            <p className="t-h3 mt-5 max-w-2xl text-paper/70">Dalla consulenza personale al coinvolgimento di Qcore.</p>
          </Reveal>

          <div className="mt-16 grid gap-px bg-paper/20 md:grid-cols-3">
            {[
              ['+300%', 'Crescita del fatturato'],
              ['Top 50', "L'e-commerce tra le prime 50 farmacie online italiane secondo Ecommerce Italia"],
              ['< budget', 'Risultati ottenuti con un budget pubblicitario inferiore rispetto ai periodi precedenti'],
            ].map(([n, l], i) => (
              <Reveal key={n} delay={i * 100} className="bg-sanvito py-8 md:px-8 md:first:pl-0">
                <div className="font-display text-[clamp(3.2rem,6vw,5.5rem)] leading-none">{n}</div>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/75">{l}</p>
              </Reveal>
            ))}
          </div>

          <div className="grid-12 mt-16 gap-y-10">
            <Reveal className="col-span-4 md:col-span-8 lg:col-span-5">
              <Prose className="text-paper/75">
                <p>Farmacia San Vito rappresenta una delle esperienze nelle quali il rapporto con l'impresa è partito da un'attività di consulenza personale e si è successivamente sviluppato attraverso il coinvolgimento di Qcore.</p>
                <p>Il percorso è proseguito attraverso il lavoro operativo di Qcore, con interventi sulla SEO, sulle campagne Google Ads e Meta Ads, sull'ottimizzazione del sito e sull'email marketing.</p>
              </Prose>
            </Reveal>
            <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
              <RoleSplit tone="ink" personal="Consulenza personale: il punto di partenza del rapporto con l'impresa." team="Lavoro operativo: SEO, Google Ads e Meta Ads, ottimizzazione del sito, email marketing." />
            </div>
          </div>
        </div>
      </section>

      {/* Confartigianato */}
      <section id="confartigianato" className="scroll-mt-16 py-24 md:py-32">
        <div className="shell grid-12 gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <div className="flex items-baseline justify-between">
              <Label n="02" className="text-stone">
                Innovation Manager
              </Label>
              <span className="text-sm text-stone">2020 — 2021</span>
            </div>
            <Reveal>
              <h2 className="t-h2 mt-6">Confartigianato Salerno</h2>
              <p className="t-lead mt-3 text-stone">Innovation Manager e sviluppo di progetti imprenditoriali.</p>
            </Reveal>
            <Reveal delay={100} className="mt-8">
              <Prose>
                <p>L'esperienza con Confartigianato Salerno si è sviluppata nell'ambito delle attività legate all'Innovation Manager, all'innovazione e all'affiancamento delle imprese.</p>
                <p>Un'attività che ha richiesto di confrontarsi con realtà imprenditoriali differenti, lavorando sul rapporto tra obiettivi aziendali, strumenti digitali e possibilità concrete di sviluppo.</p>
              </Prose>
            </Reveal>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <ol className="grid gap-px bg-ink/15 sm:grid-cols-3">
              {["Analisi delle esigenze delle aziende", 'Individuazione di opportunità di sviluppo', 'Supporto nella definizione di progetti e interventi di innovazione'].map((x, i) => (
                <Reveal as="li" key={x} delay={i * 80} className="flex min-h-44 flex-col justify-between bg-paper p-5">
                  <span className="text-xs text-signal">0{i + 1}</span>
                  <span className="font-display text-lg leading-tight">{x}</span>
                </Reveal>
              ))}
            </ol>
            <Placeholder label="Documenti e materiali del percorso Innovation Manager" className="mt-4 aspect-[16/7]" />
          </div>
        </div>
      </section>

      {/* Nola + In Reception */}
      <section className="border-t border-ink/15">
        <div className="shell grid lg:grid-cols-2">
          <article id="nola" className="scroll-mt-16 border-b border-ink/15 py-24 lg:border-r lg:border-b-0 lg:pr-12">
            <div className="flex items-baseline justify-between">
              <Label n="03" className="text-stone">
                E-commerce
              </Label>
              <span className="text-sm text-stone">2020 — 2021</span>
            </div>
            <h2 className="t-h2 mt-6">Nola Ferramenta</h2>
            <Prose className="mt-8">
              <p>La collaborazione con Nola Ferramenta è iniziata poco prima del Covid, con un lavoro di consulenza strategica orientato allo sviluppo del canale e-commerce.</p>
              <p>L'arrivo della pandemia ha imposto una rapida revisione della strategia iniziale, per rispondere a un mercato profondamente cambiato.</p>
            </Prose>
            <ol className="mt-10 space-y-0 border-l border-ink/20">
              {['Strategia e-commerce, poco prima del Covid', 'Revisione rapida della strategia', 'Priorità alla forte domanda di dispositivi di protezione individuale', "Ritorno progressivo all'intero catalogo"].map((s, i) => (
                <Reveal as="li" key={s} delay={i * 70} className="relative py-3 pl-6">
                  <span className={`absolute top-[1.15rem] -left-[5px] h-2.5 w-2.5 ${i === 1 ? 'bg-signal' : 'border border-ink/40 bg-paper'}`} />
                  <span className="font-display text-lg">{s}</span>
                </Reveal>
              ))}
            </ol>
            <p className="mt-8 text-sm leading-relaxed text-stone">Un percorso nel quale la capacità di leggere il mercato e adattare le scelte strategiche è stata determinante per accompagnare lo sviluppo dell'attività online.</p>
          </article>

          <article id="in-reception" className="scroll-mt-16 py-24 lg:pl-12">
            <div className="flex items-baseline justify-between">
              <Label n="04" className="text-stone">
                Software per l'ospitalità
              </Label>
              <span className="text-sm text-stone">2016 — 2017</span>
            </div>
            <h2 className="t-h2 mt-6">In Reception</h2>
            <p className="t-lead mt-3 text-stone">Innovazione digitale e servizi per l'ospitalità.</p>
            <Reveal className="mt-10 bg-ink p-6 text-paper md:p-8">
              <div className="font-display text-[clamp(3rem,6vw,5rem)] leading-none text-signal">12.500+</div>
              <p className="mt-3 text-sm text-paper/75">Sessioni mensili provenienti dalla ricerca organica</p>
            </Reveal>
            <Prose className="mt-8">
              <p>Il progetto è iniziato nella fase di lancio del software gestionale per strutture ricettive, con la definizione di una strategia digitale che puntava soprattutto sul posizionamento organico.</p>
              <p>
                <strong>Il mio ruolo</strong> ha riguardato la definizione della strategia di lancio, del posizionamento digitale e del piano editoriale, con l'obiettivo di costruire visibilità online prima ancora dell'uscita del prodotto, lavorando sulla SEO e su contenuti capaci di intercettare le ricerche dei gestori su Google.
              </p>
            </Prose>
          </article>
        </div>
      </section>

      {/* Today */}
      <section className="bg-paper-2 py-24 md:py-36">
        <div className="shell">
          <Label className="text-stone">Oggi</Label>
          <Reveal>
            <h2 className="t-h1 mt-6 max-w-[16ch]">Dalla consulenza all'operatività</h2>
          </Reveal>
          <div className="grid-12 mt-14 gap-y-10">
            <Reveal className="col-span-4 md:col-span-8 lg:col-span-5">
              <p className="t-lead">Oggi affianco le imprese anche assumendo un ruolo diretto nella gestione del marketing, dalla definizione delle scelte strategiche al coordinamento delle persone e delle attività necessarie per realizzarle.</p>
            </Reveal>
            <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
              <p className="t-label text-stone">Posso lavorare con</p>
              <ul className="mt-4 border-t border-ink">
                {['Le risorse già presenti in azienda', 'Professionisti e fornitori esterni, coordinati', 'Il team di Qcore, quando servono competenze operative specifiche'].map((x, i) => (
                  <Reveal as="li" key={x} delay={i * 80} className="flex gap-5 border-b border-ink/15 py-5">
                    <span className="pt-1.5 text-xs text-signal">0{i + 1}</span>
                    <span className="font-display text-2xl leading-tight">{x}</span>
                  </Reveal>
                ))}
              </ul>
              <p className="mt-8 text-ink-3">È un modello di lavoro che permette alle imprese di avere una direzione marketing anche senza costruire necessariamente una struttura interna dedicata.</p>
              <div className="mt-10">
                <Cta to="/contatti/" variant="solid">
                  Parliamo del tuo progetto
                </Cta>
              </div>
            </div>
          </div>
        </div>
      </section>

      <NextCase current="/imprese/consulenza-sviluppo-impresa/" />
    </>
  )
}
