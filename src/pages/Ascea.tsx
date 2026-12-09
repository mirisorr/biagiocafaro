import { Crumb, Figure, KeyFacts, Label, NextCase, Placeholder, Prose, Reveal, RiseText, RoleSplit } from '../components/ui'

export default function Ascea() {
  return (
    <>
      <section className="grid min-h-[100svh] lg:grid-cols-2">
        <div className="flex flex-col bg-ascea px-5 pt-32 pb-12 text-paper md:px-10 md:pt-40 xl:pl-14">
          <Crumb area="politica" current="Ascea Futura" tone="light" />
          <p className="t-display mt-auto pt-16 text-[clamp(3.5rem,9vw,8.5rem)]" aria-label="Sicura. Smart. Sostenibile.">
            <RiseText text="Sicura." delay={150} step={40} />
            <RiseText text="Smart." delay={450} step={40} />
            <RiseText text="Sostenibile." delay={700} step={40} className="text-paper/45" />
          </p>
          <Reveal delay={900} className="mt-12 border-t border-paper/25 pt-6">
            <h1 className="t-h3">Ascea Futura / Stefano Sansone</h1>
            <p className="t-label mt-3 text-paper/60">Elezioni comunali 2024</p>
          </Reveal>
        </div>
        <div className="relative min-h-[60svh] overflow-hidden">
          <img src="/images/ascea-piazza.jpg" alt="Incontro pubblico serale in piazza" className="absolute inset-0 h-full w-full animate-[fade-in_1.4s_ease-out] object-cover grayscale" />
          <span className="t-label absolute bottom-5 left-5 text-paper/80">Immagine di riferimento</span>
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="shell grid-12 gap-y-12">
          <Reveal className="col-span-4 md:col-span-8 lg:col-span-8">
            <p className="font-display text-[clamp(1.8rem,3.6vw,3.4rem)] leading-[1.06]">
              Il lavoro strategico è partito da un punto preciso: <span className="text-ascea">trasformare un percorso amministrativo già esistente in una proposta nuova, riconoscibile e proiettata al futuro.</span>
            </p>
          </Reveal>
          <Reveal delay={100} className="col-span-4 md:col-span-6 md:col-start-3 lg:col-span-4 lg:col-start-9">
            <Prose>
              <p>Il contesto richiedeva di tenere insieme la continuità dell'esperienza amministrativa e la necessità di aprire una fase nuova, capace di coinvolgere la comunità e proporre obiettivi chiari per il territorio.</p>
              <p>
                <strong>«Sicura. Smart. Sostenibile.»</strong> è diventata la sintesi del posizionamento della campagna.
              </p>
            </Prose>
          </Reveal>
        </div>

        <div className="shell mt-20">
          <Label className="text-stone">Il lavoro ha riguardato</Label>
          <ol className="mt-6 grid gap-px bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
            {['Affiancamento strategico del candidato e del gruppo civico', 'Definizione dei temi', 'Linguaggio della campagna', 'Coordinamento della comunicazione'].map((x, i) => (
              <Reveal as="li" key={x} delay={i * 70} className="flex min-h-44 flex-col justify-between bg-paper p-5 md:p-6">
                <span className="text-xs text-signal">0{i + 1}</span>
                <span className="font-display text-xl leading-tight">{x}</span>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-10 max-w-2xl">
            <p className="t-body text-ink-3">La vittoria elettorale ha concluso un percorso nel quale il posizionamento e la proposta politica sono stati costruiti insieme alla comunicazione.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper-2 py-24 md:py-36">
        <div className="shell">
          <Label className="text-stone">Ruoli</Label>
          <Reveal>
            <h2 className="t-h2 mt-6 max-w-[20ch]">Dalla strategia elettorale alla consulenza politico-istituzionale</h2>
          </Reveal>
          <div className="mt-14">
            <RoleSplit
              personal="Affiancamento politico e strategico diretto: definizione del posizionamento e dei temi della campagna, costruzione dei messaggi e dei contenuti della proposta politica."
              team="Su questa impostazione, Qcore mi ha affiancato nel curare l'identità visiva, i contenuti e gli strumenti della campagna elettorale."
            />
          </div>
          <div className="grid-12 mt-16 gap-y-8">
            <Reveal className="col-span-4 md:col-span-8 lg:col-span-5">
              <p className="t-lead">La collaborazione è proseguita anche dopo la vittoria del 2024, attraverso la consulenza politica e la comunicazione politico-istituzionale.</p>
            </Reveal>
            <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
              <p className="t-label text-stone">Accompagnando l'attività di Stefano Sansone come</p>
              <ul className="mt-4 border-t border-ink">
                <li className="border-b border-ink/15 py-4 font-display text-2xl">Sindaco di Ascea</li>
                <li className="border-b border-ink/15 py-4 font-display text-2xl">Presidente della Comunità del Parco Nazionale del Cilento, Vallo di Diano e Alburni</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="shell">
          <Label className="text-stone">Materiali della campagna</Label>
          <div className="mt-8 grid gap-4 md:grid-cols-12">
            <Figure src="/images/ascea-piazza.jpg" alt="Evento pubblico della campagna" tone="mono" className="md:col-span-8 [&>div]:aspect-[16/10]" caption="Fotografie di eventi — immagine di riferimento" />
            <div className="grid gap-4 md:col-span-4">
              <Placeholder label="Materiali elettorali" className="aspect-[4/3] md:aspect-auto" />
              <Placeholder label="Contenuti digitali" className="aspect-[4/3] md:aspect-auto" />
            </div>
          </div>
          <div className="mt-20 max-w-3xl">
            <KeyFacts
              items={[
                ['Agency', 'Qcore'],
                ['Claim', 'Sicura. Smart. Sostenibile.'],
                ['Periodo', 'Elezioni comunali 2024'],
                ['Ruolo', 'Affiancamento strategico del candidato e del gruppo civico'],
                ['Esito', 'Vittoria elettorale'],
              ]}
            />
          </div>
        </div>
      </section>

      <NextCase current="/strategia-politica/ascea-futura-stefano-sansone/" />
    </>
  )
}
