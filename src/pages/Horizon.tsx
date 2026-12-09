import { Arrow, Crumb, KeyFacts, Label, NextCase, Prose, Reveal, RiseText } from '../components/ui'

const JOURNEY = [
  ['Scoperta', 'La scoperta della destinazione'],
  ['Esperienze', 'La conoscenza delle esperienze che si possono vivere'],
  ['Viaggio', 'La scelta delle strutture ricettive e dei servizi da prenotare'],
]

export default function Horizon() {
  return (
    <>
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-horizon text-paper">
        <img src="/images/cilento-horizon.jpg" alt="La costa del Cilento all'ora blu" className="absolute inset-0 h-full w-full animate-[fade-in_1.6s_ease-out] object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-horizon/60 via-transparent to-horizon" />
        <div className="shell relative mt-auto pt-36 pb-12 md:pb-16">
          <Crumb area="territori" current="Cilento Horizon" tone="light" />
          <p className="t-display mt-8 text-[clamp(4rem,16vw,16rem)]" aria-label="Live Beyond">
            <RiseText text="Live Beyond" delay={200} step={50} />
          </p>
          <Reveal delay={800} className="mt-10 grid gap-6 border-t border-paper/25 pt-6 md:grid-cols-2">
            <h1 className="t-h3">Cilento Horizon</h1>
            <p className="text-paper/80 md:text-right">Un nuovo modo di raccontare e vivere il Cilento.</p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="shell">
          <Label className="text-stone">La domanda</Label>
          <Reveal>
            <p className="mt-6 max-w-5xl font-display text-[clamp(2rem,4.4vw,4.2rem)] leading-[1.02]">
              Come comunicare e promuovere il Cilento nella sua interezza, <span className="text-horizon/60">valorizzando le differenze che lo caratterizzano?</span>
            </p>
          </Reveal>
          <div className="grid-12 mt-16 gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <div className="grid grid-cols-2 gap-px bg-ink/15">
                {['Costa e aree interne', 'Borghi e siti archeologici', 'Paesaggi naturali', 'Cultura e comunità', 'Imprese e operatori', 'Strutture ricettive e servizi'].map((x, i) => (
                  <Reveal key={x} delay={i * 50} className={`p-4 md:p-5 ${i > 3 ? 'bg-paper-2' : 'bg-paper'}`}>
                    <span className="font-display text-lg leading-tight md:text-xl">{x}</span>
                  </Reveal>
                ))}
              </div>
            </div>
            <Reveal delay={100} className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8">
              <Prose>
                <p>Un territorio che comprende costa e aree interne, borghi e siti archeologici, paesaggi naturali, cultura e comunità. Un patrimonio articolato, al quale si affiancano imprese, strutture ricettive, operatori e servizi che contribuiscono a definire l'esperienza di chi sceglie di visitarlo.</p>
                <p>Da questa riflessione è nata l'idea di costruire un luogo digitale nel quale iniziare a vivere il Cilento già prima di raggiungerlo, andando oltre le funzionalità tradizionali di una piattaforma di destinazione turistica.</p>
              </Prose>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Platform */}
      <section className="bg-horizon py-24 text-paper md:py-36">
        <div className="shell">
          <Label className="text-paper/50">La piattaforma</Label>
          <h2 className="t-h2 mt-6 max-w-[20ch]">Dalla scoperta della destinazione alla prenotazione</h2>

          <div className="mt-16 grid items-end gap-6 md:grid-cols-12">
            {/* desktop frame */}
            <Reveal className="md:col-span-9">
              <div className="border border-paper/15 bg-ink/40 p-2">
                <div className="flex items-center gap-1.5 px-2 pb-2">
                  <span className="h-2 w-2 rounded-full bg-paper/25" />
                  <span className="h-2 w-2 rounded-full bg-paper/25" />
                  <span className="h-2 w-2 rounded-full bg-paper/25" />
                  <span className="ml-3 text-[10px] text-paper/40">Schermata desktop · da inserire</span>
                </div>
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img src="/images/cilento-horizon.jpg" alt="" loading="lazy" className="h-full w-full object-cover opacity-70" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10">
                    <span className="t-label text-paper/60">Cilento Horizon</span>
                    <span className="mt-2 font-display text-3xl md:text-5xl">Live Beyond</span>
                  </div>
                </div>
              </div>
            </Reveal>
            {/* mobile frame */}
            <Reveal delay={150} className="mx-auto w-1/2 md:col-span-3 md:w-full">
              <div className="rounded-[28px] border border-paper/20 bg-ink/40 p-2">
                <div className="relative aspect-[9/19] overflow-hidden rounded-[22px]">
                  <img src="/images/pisciotta.jpg" alt="" loading="lazy" className="h-full w-full object-cover opacity-70" />
                  <span className="absolute inset-x-0 bottom-0 p-4 text-[10px] text-paper/60">Schermata mobile · da inserire</span>
                </div>
              </div>
            </Reveal>
          </div>

          <ol className="mt-20 grid gap-px bg-paper/15 md:grid-cols-3">
            {JOURNEY.map(([k, v], i) => (
              <Reveal as="li" key={k} delay={i * 100} className="bg-horizon py-6 md:px-6 md:first:pl-0">
                <span className="flex items-center gap-3 text-xs text-paper/50">
                  0{i + 1} {i < 2 && <Arrow className="text-signal" />}
                </span>
                <p className="mt-4 font-display text-3xl">{k}</p>
                <p className="mt-2 text-sm text-paper/70">{v}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-14 max-w-3xl">
            <p className="t-lead text-paper/85">Un ambiente in cui il racconto dei luoghi si intreccia con strumenti immersivi, virtual tour e funzionalità basate sull'intelligenza artificiale, permettendo al visitatore di esplorare il territorio, conoscerne le caratteristiche e immaginare il proprio viaggio.</p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="shell grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <Label className="text-stone">Con Qcore</Label>
            <Reveal>
              <p className="t-h3 mt-6">Abbiamo dato forma a questa visione attraverso un lavoro di strategia, posizionamento, identità visiva, contenuti, comunicazione e sviluppo digitale.</p>
            </Reveal>
            <Reveal delay={100} className="mt-10 bg-paper-2 p-6">
              <span className="t-label text-stone">Cofinanziamento</span>
              <p className="mt-3 font-display text-2xl leading-tight">Regione Campania</p>
              <p className="mt-1 text-sm text-ink-3">Nell'ambito del Fondo Unico Nazionale per il Turismo</p>
            </Reveal>
            <a href="#" className="group mt-10 inline-flex items-center gap-3 text-sm text-stone hover:text-ink">
              Vai alla piattaforma <Arrow dir="up-right" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <KeyFacts
              items={[
                ['Ambito', 'Marketing territoriale e destination marketing'],
                ['Territorio', 'Cilento'],
                ['Progetto', 'Cilento Horizon — Live Beyond'],
                ['Ruolo Qcore', 'Strategia, branding, comunicazione, contenuti e sviluppo della piattaforma'],
                ['Funzioni', "Esplorazione immersiva del territorio, virtual tour, strumenti basati sull'intelligenza artificiale, scoperta delle esperienze, ospitalità e prenotazioni"],
              ]}
            />
          </div>
        </div>
      </section>

      <NextCase current="/marketing-territoriale/cilento-horizon/" />
    </>
  )
}
