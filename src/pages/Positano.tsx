import { Crumb, Figure, KeyFacts, Label, NextCase, Placeholder, Prose, Reveal, RiseText, RoleSplit } from '../components/ui'

export default function Positano() {
  return (
    <>
      <section className="relative overflow-hidden bg-positano pt-32 pb-16 text-ink md:pt-40 md:pb-24">
        <div className="shell">
          <Crumb area="politica" current="SuPer Positano" />
          <p className="t-display mt-12 text-[clamp(4rem,14vw,14rem)]" aria-label="Meriti di viverla">
            <RiseText text="Meriti di" delay={150} step={40} />
            <RiseText text="viverla" delay={500} step={50} className="md:pl-[30%]" />
          </p>
          <div className="grid-12 mt-14 items-end gap-y-10">
            <Reveal delay={800} className="col-span-4 md:col-span-4 lg:col-span-5">
              <h1 className="t-h3">SuPer Positano / Gabriella Guida</h1>
              <p className="t-label mt-3 text-ink/60">Elezioni comunali 2026</p>
            </Reveal>
            <Figure src="/images/positano.jpg" alt="Residenti nei vicoli di Positano" caption="Positano — immagine di riferimento" className="col-span-4 md:col-span-4 lg:col-span-4 lg:col-start-9 [&>div]:aspect-[4/5] [&_figcaption]:text-ink/60" />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="shell">
          <Reveal>
            <p className="t-h2 max-w-[22ch]">Il lavoro strategico è partito da un contesto politico particolare.</p>
          </Reveal>
          <div className="mt-16 grid gap-px bg-ink/15 md:grid-cols-2">
            <Reveal className="bg-paper py-8 md:pr-10">
              <span className="t-label text-signal">Da una parte</span>
              <p className="mt-5 text-lg leading-relaxed text-ink-3">Positano, una delle destinazioni turistiche più conosciute al mondo, dove la pressione del turismo rende sempre più centrali questioni come la mobilità, i parcheggi, i servizi e la qualità della vita dei residenti.</p>
            </Reveal>
            <Reveal delay={120} className="bg-paper py-8 md:pl-10">
              <span className="t-label text-signal">Dall'altra</span>
              <p className="mt-5 text-lg leading-relaxed text-ink-3">Un gruppo civico che, dopo una prima esperienza elettorale e sei anni di opposizione, aveva consolidato una propria identità politica, coinvolgendo progressivamente nuove persone e una nuova generazione di protagonisti.</p>
            </Reveal>
          </div>
          <div className="mt-16 grid gap-8 border-t border-ink pt-10 sm:grid-cols-2">
            <Reveal>
              <div className="font-display text-[clamp(4rem,8vw,7rem)] leading-none">16</div>
              <p className="mt-2 text-sm text-stone">anni di un'amministrazione consolidata alla guida del Comune</p>
            </Reveal>
            <Reveal delay={100}>
              <div className="font-display text-[clamp(4rem,8vw,7rem)] leading-none text-signal">6</div>
              <p className="mt-2 text-sm text-stone">anni di opposizione del gruppo civico</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 text-paper md:py-36">
        <div className="shell grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <Label className="text-paper/50">La sfida</Label>
            <Reveal>
              <p className="t-h3 mt-6">Costruire un'alternativa riconoscibile a un'amministrazione consolidata, valorizzando il percorso già compiuto dal gruppo e dando forma a una proposta politica capace di parlare alle esigenze della comunità.</p>
            </Reveal>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8">
            <Label className="text-paper/50">Il tema centrale</Label>
            <Reveal>
              <p className="t-display mt-6 text-[clamp(3.5rem,7vw,6.5rem)] text-positano">Vivibilità</p>
            </Reveal>
            <Prose className="mt-8 text-paper/70">
              <p>Il lavoro sulla strategia e sul posizionamento si è concentrato proprio sul rapporto tra il paese e i suoi residenti, individuando nella vivibilità il tema centrale della campagna.</p>
              <p>Da qui il claim «Meriti di viverla», che ha sintetizzato il posizionamento politico di SuPer Positano, mettendo al centro la vivibilità del paese, il rapporto con la comunità e le prospettive per chi sceglie di continuare a vivere a Positano.</p>
            </Prose>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="shell">
          <Label className="text-stone">Ruoli</Label>
          <Reveal>
            <h2 className="t-h2 mt-6 max-w-[18ch]">Dalla direzione all'identità della campagna</h2>
          </Reveal>
          <div className="mt-14">
            <RoleSplit
              personal="Consulenza politica e strategica a sostegno della candidatura di Gabriella Guida, dalla definizione dei temi e dei messaggi fino alla costruzione della comunicazione della campagna."
              team="Qcore ha tradotto il claim nell'identità visiva, declinandolo nei materiali elettorali, nei contenuti digitali e negli strumenti di comunicazione."
            />
          </div>
          <Reveal className="mt-16 max-w-3xl">
            <p className="t-lead">
              Il percorso si è concluso con la <strong className="font-medium">vittoria alle elezioni comunali del 2026</strong>, al termine di una campagna che ha portato SuPer Positano alla guida del Comune dopo sei anni di opposizione.
            </p>
            <p className="t-body mt-5 text-ink-3">Un risultato che ha segnato l'avvio di una nuova fase amministrativa per il paese, dando seguito al percorso politico costruito dal gruppo civico negli anni precedenti.</p>
          </Reveal>

          <div className="mt-20 grid gap-4 md:grid-cols-3">
            <Placeholder label="Identità visiva della campagna" className="aspect-[4/5]" />
            <Placeholder label="Materiali elettorali" className="aspect-[4/5]" />
            <Placeholder label="Contenuti digitali" className="aspect-[4/5]" />
          </div>

          <div className="mt-20 max-w-3xl">
            <KeyFacts
              items={[
                ['Campagna', 'SuPer Positano / Gabriella Guida'],
                ['Claim', 'Meriti di viverla'],
                ['Periodo', 'Elezioni comunali 2026'],
                ['Focus strategico', 'Vivibilità, comunità, alternativa civica e cambiamento amministrativo'],
                ['Esito', 'Vittoria elettorale'],
              ]}
            />
          </div>
        </div>
      </section>

      <NextCase current="/strategia-politica/super-positano-gabriella-guida/" />
    </>
  )
}
