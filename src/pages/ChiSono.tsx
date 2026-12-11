import type { ReactNode } from 'react'
import { Link } from '../lib/router'
import { AREAS } from '../lib/content'
import { Arrow, Figure, Label, Reveal, RiseText } from '../components/ui'

function Step({ label, years, children }: { label: string; years?: string; children: ReactNode }) {
  return (
    <Reveal className="grid gap-4 border-t border-ink/15 py-10 md:grid-cols-[14rem_1fr] md:gap-10 md:py-14">
      <div>
        <div className="t-label text-signal">{label}</div>
        {years && <div className="mt-2 text-sm text-stone">{years}</div>}
      </div>
      <div className="t-body max-w-2xl space-y-5 text-ink-3 lg:text-lg lg:leading-relaxed">{children}</div>
    </Reveal>
  )
}

export default function ChiSono() {
  return (
    <>
      <section className="pt-32 md:pt-44">
        <div className="shell grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <Label className="text-stone">Biografia</Label>
            <h1 className="t-display mt-10 text-[clamp(4rem,12vw,11rem)]" aria-label="Chi sono">
              <RiseText text="Chi sono" step={50} />
            </h1>
            <Reveal delay={400}>
              <p className="t-h3 mt-8 text-stone">Dal racconto dei luoghi alla strategia.</p>
            </Reveal>
            <Reveal delay={550} className="mt-16 max-w-xl">
              <p className="t-lead">Mi chiamo Biagio Cafaro e lavoro tra marketing, imprese, territorio e politica.</p>
            </Reveal>
          </div>
          {/* Slot for an authentic personal photograph */}
          <Reveal delay={300} className="col-span-4 md:col-span-5 md:col-start-4 lg:col-span-4 lg:col-start-9">
            <div className="relative aspect-[4/5] overflow-hidden bg-ink text-paper">
              <span className="t-display absolute -right-4 -bottom-6 text-[14rem] leading-none text-paper/[0.06]">BC</span>
              <div className="absolute inset-0 flex flex-col justify-between p-6">
                <span className="t-label text-paper/50">Fotografia personale autentica</span>
                <span className="font-display text-2xl leading-tight">
                  Biagio Cafaro
                  <span className="block text-base text-paper/50">Marketing Manager</span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="shell">
          <Step label="Formazione">
            <p>Il mio percorso parte dalla filosofia, passa per il giornalismo e arriva poi al marketing digitale e ai nuovi media. Ho una laurea specialistica in Filosofia Teoretica, Morale, Politica ed Estetica e un master di secondo livello in Giornalismo e Nuovi Media.</p>
            <p className="font-display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.1] text-ink">Una formazione che ancora oggi influenza il mio modo di lavorare: prima di comunicare qualcosa, bisogna capirla.</p>
            <p>Capire i luoghi, le persone, i contesti, le tensioni, le possibilità e le percezioni.</p>
          </Step>
          <Reveal className="grid gap-4 pb-10 md:grid-cols-[14rem_1fr] md:gap-10">
            <span />
            <Figure src="/images/scrivania.jpg" alt="Libri, giornali e appunti su una scrivania" caption="Tra filosofia e giornalismo — immagine di riferimento" className="max-w-2xl [&>div]:aspect-[16/10]" />
          </Reveal>
          <Step label="Giornalismo">
            <p>Sono partito dal giornalismo, raccontando territori, comunità e cambiamenti. Ho lavorato come responsabile editoriale.</p>
          </Step>
          <Step label="Startup">
            <p>Poi sono entrato nel mondo delle startup innovative e della comunicazione digitale, in anni in cui quel settore sembrava aprire possibilità nuove.</p>
          </Step>
          <Step label="Alab Agency" years="Salerno">
            <p>Successivamente sono arrivato a Salerno, in una realtà importante come Alab Agency, dove ho lavorato su progetti e clienti strutturati, soprattutto nel settore food e nella comunicazione d'impresa.</p>
          </Step>
          <Step label="Il Cilentano" years="Dal 2019">
            <p>Durante quel percorso è nato anche Il Cilentano, un progetto editoriale pensato per osservare e raccontare il territorio da vicino, costruendo nel tempo una comunità intorno alle storie, ai luoghi e ai cambiamenti del Cilento.</p>
          </Step>
          <Step label="Il ritorno">
            <p>Poi il Covid ha cambiato molte cose. Ha cambiato progetti, priorità, prospettive e ha rafforzato la voglia di tornare, di riportare nel mio territorio competenze, metodo e visione maturati altrove.</p>
          </Step>
          <Step label="Qcore" years="Dal 2022">
            <p>Da questo percorso è nata Qcore, che ho fondato nel 2022 con l'idea di costruire nel Cilento un'agenzia capace di mettere al centro il branding, la strategia e il posizionamento. Abbiamo iniziato a operare anche attraverso i servizi più richiesti dal mercato locale, dai siti web ai social media, dalle campagne pubblicitarie al marketing digitale, mantenendo quella visione come riferimento per lo sviluppo dell'agenzia.</p>
            <p>Negli anni Qcore è cresciuta, ampliando il team, le competenze e la complessità dei progetti seguiti. Questo percorso ci ha permesso di sviluppare la visione iniziale e di affiancare imprese, istituzioni e territori dalla definizione della strategia fino alla sua realizzazione.</p>
          </Step>
        </div>
      </section>

      <section className="bg-signal py-24 md:py-36">
        <div className="shell">
          <Reveal>
            <p className="t-display max-w-[18ch] text-[clamp(2.4rem,5.5vw,5.5rem)]">Per me il marketing non è solo promozione.</p>
          </Reveal>
          <Reveal delay={120} className="mt-10 max-w-2xl">
            <p className="t-lead">È lettura del contesto, costruzione di identità, scelta di una direzione e capacità di trasformare quella direzione in valore.</p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="shell">
          <Label className="text-stone">Il mio lavoro si muove soprattutto su tre aree</Label>
          <div className="mt-10 border-t border-ink">
            {[
              { a: AREAS.impresa, t: "Attraverso Qcore, Elaion, il lavoro di consulenza con aziende e organizzazioni e le esperienze nei settori del turismo, del food, del retail, dei servizi e dell'ospitalità." },
              { a: AREAS.politica, t: 'Percorsi legati alla comunicazione politico-istituzionale e alle campagne elettorali, da Luca Cascone ad Ascea Futura con Stefano Sansone fino a SuPer Positano con Gabriella Guida.' },
              { a: AREAS.territori, t: 'Progetti come il Comune di Ascea, La Rotta dei Focei, Pisciotta Borgo Vivo e Cilento Horizon.' },
            ].map(({ a, t }, i) => (
              <Reveal key={a.to} delay={i * 80}>
                <Link to={a.to} className="group grid gap-4 border-b border-ink/15 py-8 md:grid-cols-[4rem_1fr_1.2fr_2rem] md:items-baseline md:gap-8 md:py-10">
                  <span className="text-sm text-signal">{a.n}</span>
                  <span className="font-display text-3xl leading-none transition-colors group-hover:text-signal md:text-4xl">{a.label}</span>
                  <span className="text-ink-3">{t}</span>
                  <Arrow className="hidden text-xl transition-transform group-hover:translate-x-1 md:block" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
