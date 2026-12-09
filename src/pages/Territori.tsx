import PageIntro from '../components/PageIntro'
import { Cta, Figure, Label, Mark, Placeholder, Prose, Reveal } from '../components/ui'

export default function Territori() {
  return (
    <>
      <PageIntro area="territori" title="Marketing territoriale" lines={['Marketing', 'territoriale']} subtitle="Identità dei luoghi, cultura, comunità e nuove traiettorie di crescita." />

      {/* Spectrum: the two extremes and the reading in between */}
      <section className="pb-24 md:pb-36">
        <div className="shell">
          <Reveal className="relative border-y border-ink py-10 md:py-14">
            <div className="grid gap-10 md:grid-cols-[1fr_auto_1fr] md:items-center">
              <div>
                <span className="t-label text-stone">Un estremo</span>
                <p className="mt-3 font-display text-xl leading-tight md:text-2xl">Il territorio come prodotto a cui attribuire un marchio, un posizionamento, una promozione.</p>
              </div>
              <div className="flex flex-col items-center gap-3 text-center md:px-10">
                <div className="relative h-px w-full bg-ink/25 md:w-64">
                  <span className="absolute top-1/2 left-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 bg-signal" />
                </div>
                <span className="t-label mt-4 text-signal">Leggere le differenze</span>
              </div>
              <div className="md:text-right">
                <span className="t-label text-stone">L'estremo opposto</span>
                <p className="mt-3 font-display text-xl leading-tight md:text-2xl">I luoghi come qualcosa di immutabile, con poco spazio per il cambiamento e la crescita.</p>
              </div>
            </div>
          </Reveal>

          <div className="grid-12 mt-16 gap-y-10 md:mt-24">
            <Reveal className="col-span-4 md:col-span-8 lg:col-span-5">
              <Prose>
                <p>Troppo spesso ho visto il marketing territoriale ridursi alla costruzione di un marchio, alla definizione di un posizionamento e alla promozione di una destinazione, quasi che il territorio fosse un prodotto al quale attribuire un'identità.</p>
                <p>Tra queste due interpretazioni esistono infinite sfumature, perché ogni territorio presenta condizioni, esigenze e prospettive differenti. Ci sono luoghi che hanno bisogno di costruire nuove opportunità e altri che possiedono già un patrimonio di risorse, attività e identità così articolato da rendere difficile individuare una direzione comune.</p>
              </Prose>
            </Reveal>
            <Reveal delay={100} className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
              <p className="font-display text-[clamp(1.6rem,2.8vw,2.6rem)] leading-[1.1]">
                È proprio nella capacità di leggere queste differenze che si colloca, per me, il marketing territoriale.
              </p>
              <Prose className="mt-8">
                <p>Comprendere la storia, il patrimonio naturale e culturale, le comunità e le aspirazioni di chi vive un luogo, per individuare un posizionamento coerente con ciò che il territorio esprime e con le possibilità che può realmente sviluppare.</p>
                <p>Su questa visione si inseriscono i progetti che ho seguito negli anni, dalla valorizzazione dei borghi alle relazioni culturali internazionali, dalla comunicazione istituzionale alla costruzione di strumenti per organizzare e promuovere l'offerta turistica.</p>
              </Prose>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Rotta dei Focei */}
      <section className="bg-focei text-paper">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[60vw] overflow-hidden lg:min-h-0">
            <img src="/images/velia.jpg" alt="Elea-Velia" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="px-5 py-20 md:px-10 md:py-28 xl:px-14">
            <Label n="01" className="text-paper/60">
              Cultura · Mediterraneo
            </Label>
            <Reveal>
              <h2 className="t-h2 mt-6">La Rotta dei Focei</h2>
              <p className="t-lead mt-3 text-paper/70">Identità culturale e relazioni internazionali nel Mediterraneo.</p>
            </Reveal>
            <Prose className="mt-8 max-w-lg text-paper/75">
              <p>Un progetto di marketing territoriale e culturale che parte dalla storia dell'antica Elea-Velia e dal rapporto con le città di fondazione focea per costruire nuove relazioni tra territori del Mediterraneo.</p>
              <p>Attraverso il coinvolgimento di istituzioni e realtà culturali, La Rotta dei Focei contribuisce a valorizzare il patrimonio storico di Ascea e a collocarlo all'interno di una rete internazionale di luoghi accomunati da origini e identità culturali.</p>
            </Prose>
            <div className="mt-10">
              <Cta to="/marketing-territoriale/rotta-dei-focei/" variant="light">
                Scopri La Rotta dei Focei
              </Cta>
            </div>
          </div>
        </div>
      </section>

      {/* Pisciotta */}
      <section className="py-24 md:py-36">
        <div className="shell grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <Label n="02" className="text-stone">
              Borghi · comunità
            </Label>
            <Reveal>
              <h2 className="t-h2 mt-6">Pisciotta Borgo Vivo</h2>
              <p className="t-lead mt-3 text-pisciotta">Quando un paese torna a essere comunità.</p>
            </Reveal>
            <Prose className="mt-8">
              <p>Un progetto di marketing territoriale dedicato a Pisciotta e ai suoi paesi, con l'obiettivo di costruire un posizionamento riconoscibile a partire dalla storia, dalle caratteristiche dei luoghi e dalle comunità che li abitano.</p>
              <p>Il lavoro ha riguardato la definizione del piano di marketing e comunicazione, fino alla presentazione del progetto durante Dietro il Paesaggio – Rodio Mediterraneo Interiore.</p>
            </Prose>
            <div className="mt-10">
              <Cta to="/marketing-territoriale/pisciotta-borgo-vivo/">Scopri Pisciotta Borgo Vivo</Cta>
            </div>
          </div>
          <Figure src="/images/pisciotta.jpg" alt="Il borgo di Pisciotta" caption="Pisciotta — immagine di riferimento" className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6 [&>div]:aspect-[4/3]" />
        </div>
      </section>

      {/* Cilento Horizon */}
      <section className="relative overflow-hidden bg-horizon text-paper">
        <img src="/images/cilento-horizon.jpg" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-horizon via-horizon/70 to-transparent" />
        <div className="shell relative py-24 md:py-36">
          <div className="max-w-xl">
            <Label n="03" className="text-paper/60">
              Destinazione · digitale
            </Label>
            <Reveal>
              <h2 className="t-h2 mt-6">Cilento Horizon</h2>
              <p className="t-lead mt-3 text-paper/75">Una piattaforma per esperienze vere.</p>
            </Reveal>
            <Prose className="mt-8 text-paper/80">
              <p>Un progetto di Qcore, cofinanziato dalla Regione Campania, nato per costruire un'esperienza digitale attraverso la quale iniziare a scoprire e vivere il Cilento già prima di raggiungerlo.</p>
              <p>Attraverso contenuti immersivi, virtual tour e funzionalità basate sull'intelligenza artificiale, Cilento Horizon vuole accompagnare il visitatore nella conoscenza del territorio, nella scoperta delle esperienze e nell'organizzazione del viaggio.</p>
            </Prose>
            <div className="mt-10">
              <Cta to="/marketing-territoriale/cilento-horizon/" variant="light">
                Scopri Cilento Horizon
              </Cta>
            </div>
          </div>
        </div>
      </section>

      {/* Il Cilentano */}
      <section className="py-24 md:py-36">
        <div className="shell grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <Label n="04" className="text-stone">
              Progetto editoriale · dal 2019
            </Label>
            <Reveal>
              <h2 className="t-h2 mt-6">Il Cilentano</h2>
              <p className="t-lead mt-3 text-stone">Racconto, identità e pubblico territoriale.</p>
            </Reveal>
            <Prose className="mt-8">
              <p>Il progetto editoriale che ho fondato nel 2019 e attraverso il quale ho sviluppato negli anni un rapporto diretto con il racconto del territorio del Cilento, delle sue comunità e delle sue trasformazioni.</p>
            </Prose>
            <Reveal className="mt-10 border-t border-ink pt-6">
              <div className="font-display text-[clamp(2.8rem,5vw,4.5rem)] leading-none">~ 500.000</div>
              <p className="mt-3 text-sm text-stone">visite annuali sul sito web, circa mezzo milione</p>
            </Reveal>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <div className="border border-ink/15 bg-paper-2 p-3">
              <div className="flex items-center gap-1.5 pb-3">
                <span className="h-2 w-2 rounded-full bg-ink/20" />
                <span className="h-2 w-2 rounded-full bg-ink/20" />
                <span className="h-2 w-2 rounded-full bg-ink/20" />
              </div>
              <Placeholder label="Screenshot del portale Il Cilentano" className="aspect-[16/10]" />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <Placeholder label="Materiali editoriali" className="aspect-[4/3]" />
              <Placeholder label="Fotografie" className="aspect-[4/3]" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 text-paper md:py-36">
        <div className="shell grid-12 gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <Label className="text-paper/50">Sintesi</Label>
            <h2 className="t-h2 mt-6">Una direzione comune</h2>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
            <p className="t-lead text-paper/85">La Rotta dei Focei, Pisciotta Borgo Vivo e Cilento Horizon rappresentano tre modi differenti di lavorare sul marketing territoriale:</p>
            <ul className="mt-10 border-t border-paper/20">
              {['Valorizzazione del patrimonio culturale', "Costruzione di un'identità per i borghi", "Organizzazione e promozione dell'offerta turistica"].map((x) => (
                <Reveal as="li" key={x} className="flex items-center gap-4 border-b border-paper/20 py-5 font-display text-2xl">
                  <Mark /> {x}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
