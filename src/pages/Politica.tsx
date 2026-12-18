import PageIntro from '../components/PageIntro'
import { Cta, Figure, Label, Prose, Reveal } from '../components/ui'

export default function Politica() {
  return (
    <>
      <PageIntro
        area="politica"
        title="Strategia politica e consenso"
        lines={['Strategia politica', 'e consenso']}
        subtitle="Strategia politica e campagne elettorali."
        aside={
          <p className="font-display text-2xl leading-tight md:text-3xl">
            Tre percorsi politici. Tre vittorie. <span className="text-signal">Tre modi diversi di costruire consenso.</span>
          </p>
        }
      />

      <div className="md:px-10 xl:px-14">
        <Figure src="/images/ascea-piazza.jpg" alt="Un incontro pubblico in piazza durante una campagna civica" caption="Fotografia documentale — immagine di riferimento" tone="mono" className="mx-auto max-w-[1328px] [&>div]:aspect-[4/3] md:[&>div]:aspect-[21/9] [&_figcaption]:px-5 md:[&_figcaption]:px-0" />
      </div>

      <section className="py-24 md:py-36">
        <div className="shell grid-12 gap-y-12">
          <Reveal className="col-span-4 md:col-span-8 lg:col-span-5">
            <Prose>
              <p>Per molto tempo il consenso politico si è costruito soprattutto attraverso il radicamento sul territorio, le relazioni personali e la presenza quotidiana nelle comunità.</p>
              <p>Un modello che oggi sta cambiando profondamente, mentre la comunicazione, soprattutto online, assume un ruolo sempre più importante nella costruzione della fiducia e del rapporto tra candidati ed elettori.</p>
            </Prose>
          </Reveal>
          <Reveal delay={100} className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <p className="font-display text-[clamp(1.6rem,2.8vw,2.6rem)] leading-[1.1]">
              Avere una presenza digitale forte è fondamentale, ma lo è ancora di più sapere <span className="text-signal">cosa comunicare, come farlo e quale immagine politica costruire.</span>
            </p>
            <Prose className="mt-8">
              <p>La strategia parte dalla conoscenza del contesto, dalla definizione di un posizionamento e dalla capacità di dare coerenza ai temi, ai messaggi e alle attività della campagna.</p>
              <p>Negli anni ho affiancato candidati, amministratori e gruppi civici in percorsi politici differenti. I tre casi studio comprendono sia campagne elettorali sia attività di comunicazione politico-istituzionale, con ruoli e responsabilità differenti.</p>
            </Prose>
          </Reveal>
        </div>
      </section>

      {/* I — Cascone */}
      <section id="cascone" className="scroll-mt-16 bg-[#0e213e] py-24 text-paper md:py-32">
        <div className="shell grid-12 gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <div className="font-display text-[8rem] leading-none text-paper/10 md:text-[11rem]">I</div>
            <Label className="mt-4 text-paper/50">2018 — 2020 · In Alab Agency</Label>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
            <Reveal>
              <h2 className="t-h2">Luca Cascone</h2>
              <p className="mt-3 font-display text-2xl text-signal">#DirezioneCampania</p>
              <p className="t-label mt-6 text-paper/50">Comunicazione politico-istituzionale</p>
            </Reveal>
            <Reveal delay={100} className="mt-8">
              <Prose className="text-paper/70 [&_strong]:text-paper">
                <p>
                  All'interno di Alab Agency ho seguito <strong>come project manager</strong> la comunicazione politico-istituzionale di Luca Cascone, allora consigliere regionale della Campania e presidente della commissione Trasporti, coordinando le attività di comunicazione e lo sviluppo dei relativi strumenti, dal sito web ai canali social, fino al supporto comunicativo degli eventi.
                </p>
                <p>Il percorso si è sviluppato intorno al racconto dell'attività istituzionale, con particolare attenzione a trasporti, infrastrutture e risultati amministrativi, accompagnando anche la fase che ha portato alle elezioni regionali del 2020 e alla sua riconferma in Consiglio regionale.</p>
              </Prose>
            </Reveal>
            <div className="mt-10 flex flex-wrap gap-2">
              {['Trasporti', 'Infrastrutture', 'Risultati amministrativi', 'Riconferma regionale 2020'].map((t) => (
                <span key={t} className="border border-paper/20 px-3 py-1.5 text-sm text-paper/75">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* II — Ascea */}
      <section className="bg-[#007ab3] py-24 text-paper md:py-32">
        <div className="shell grid-12 gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <div className="font-display text-[8rem] leading-none text-paper/15 md:text-[11rem]">II</div>
            <Reveal>
              <p className="t-display mt-6 text-[clamp(2.6rem,6vw,5.5rem)]">
                Sicura<span className="text-[#e3ea47]">.</span>
                <br />
                Smart<span className="text-[#e3ea47]">.</span>
                <br />
                Sostenibile<span className="text-[#e3ea47]">.</span>
              </p>
            </Reveal>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:pt-40">
            <Label className="text-paper/60">2024 — oggi · Strategia elettorale e comunicazione politico-istituzionale</Label>
            <h2 className="t-h3 mt-6">Ascea Futura / Stefano Sansone</h2>
            <Prose className="mt-6 text-paper/75">
              <p>Con Ascea Futura ho seguito la strategia e la comunicazione della campagna elettorale di Stefano Sansone per le amministrative del 2024. Il lavoro è partito dalla necessità di dare forma a una nuova fase amministrativa, tenendo insieme continuità e rinnovamento, identità del territorio e visione del suo futuro.</p>
              <p>La vittoria elettorale ha aperto una nuova fase del progetto, che prosegue oggi attraverso l'affiancamento strategico e la comunicazione politico-istituzionale.</p>
            </Prose>
            <div className="mt-10">
              <Cta to="/strategia-politica/ascea-futura-stefano-sansone/" variant="light">
                Scopri il progetto Ascea Futura
              </Cta>
            </div>
          </div>
        </div>
      </section>

      {/* III — Positano */}
      <section className="bg-[#d50b51] py-24 text-paper md:py-32">
        <div className="shell grid-12 gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:pt-40">
            <div className="font-display text-[8rem] leading-none text-paper/15 md:text-[11rem]">III</div>
            <Label className="mt-4 text-paper/60">2026 · Strategia elettorale e comunicazione politica</Label>
            <h2 className="t-h3 mt-6">SuPer Positano / Gabriella Guida</h2>
            <Prose className="mt-6 text-paper/75">
              <p>Con SuPer Positano ho seguito la strategia e la comunicazione della campagna elettorale di Gabriella Guida, nata dalla volontà di costruire un'alternativa politica a un'amministrazione alla guida del Comune da sedici anni, dando spazio a una nuova generazione di protagonisti.</p>
              <p>Il lavoro si è concentrato sulla vivibilità del paese, il rapporto con la comunità e una nuova visione del futuro di Positano. Un percorso concluso con la vittoria alle elezioni comunali del 2026.</p>
            </Prose>
            <div className="mt-10">
              <Cta to="/strategia-politica/super-positano-gabriella-guida/" variant="light">
                Scopri il progetto SuPer Positano
              </Cta>
            </div>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <Figure src="/images/positano.jpg" alt="Vita quotidiana a Positano" className="[&>div]:aspect-[4/5]" />
            <Reveal className="mt-6">
              <p className="t-display text-[clamp(2.6rem,6vw,5.5rem)]">«Meriti di viverla»</p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
