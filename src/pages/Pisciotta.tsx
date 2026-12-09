import ImageHero from '../components/ImageHero'
import { Figure, KeyFacts, Label, Mark, NextCase, Placeholder, Prose, Reveal } from '../components/ui'

const DELIVERABLES = ['Brand', 'Strategia', 'Piano di marketing e comunicazione', 'Posizionamento', 'Video branding', 'Sito web', 'Canali social', 'Materiali della campagna']

export default function Pisciotta() {
  return (
    <>
      <ImageHero src="/images/pisciotta.jpg" alt="Il borgo di Pisciotta" area="territori" current="Pisciotta Borgo Vivo" title="Pisciotta Borgo Vivo" overlay="rgba(80,38,20,.8)">
        <div className="grid gap-6 md:grid-cols-2">
          <p className="t-h3">Un piano di marketing per raccontare Pisciotta e i suoi paesi.</p>
          <p className="t-label self-end text-paper/70 md:text-right">Progetto finanziato dal PNRR · con Qcore</p>
        </div>
      </ImageHero>

      <section className="py-24 md:py-36">
        <div className="shell grid-12 gap-y-12">
          <Reveal className="col-span-4 md:col-span-8 lg:col-span-5">
            <Prose>
              <p className="t-lead !text-ink">Pisciotta Borgo Vivo nasce nell'ambito di un progetto finanziato dal PNRR, promosso dall'amministrazione comunale per la valorizzazione di Pisciotta e dei suoi paesi.</p>
              <p>L'obiettivo è costruire un'identità territoriale riconoscibile, capace di valorizzare il patrimonio culturale, le comunità e le opportunità di sviluppo del territorio.</p>
            </Prose>
          </Reveal>
          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <Label className="text-stone">Il concept</Label>
            <Reveal>
              <p className="t-display mt-6 text-[clamp(3.4rem,7.5vw,7rem)] text-pisciotta">«Paesaggi da Vivere»</p>
            </Reveal>
            <p className="mt-8 text-ink-3">Con Qcore abbiamo sviluppato il concept «Paesaggi da Vivere», sul quale abbiamo costruito il brand, la strategia e il piano di marketing e comunicazione del progetto. Un lavoro pensato per dare coerenza alle diverse attività e costruire un racconto unitario di Pisciotta Borgo Vivo.</p>
          </div>
        </div>

        <div className="shell mt-20">
          <Label className="text-stone">Dal concept agli strumenti</Label>
          <ol className="mt-6 grid grid-cols-2 gap-px bg-ink/15 md:grid-cols-4">
            {DELIVERABLES.map((d, i) => (
              <Reveal as="li" key={d} delay={i * 50} className="flex min-h-32 flex-col justify-between bg-paper p-4 md:min-h-40 md:p-5">
                <span className="text-xs text-pisciotta">0{i + 1}</span>
                <span className="font-display text-lg leading-tight md:text-xl">{d}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ink py-24 text-paper md:py-36">
        <div className="shell">
          <div className="group relative">
            <Placeholder tone="ink" label="Video branding Pisciotta Borgo Vivo · da inserire" className="aspect-[4/3] md:aspect-[21/9]" />
            <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span className="flex h-20 w-20 items-center justify-center bg-pisciotta transition-transform duration-500 group-hover:scale-110">
                <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor" aria-hidden>
                  <path d="M7 4l13 8-13 8z" />
                </svg>
              </span>
            </span>
          </div>
          <div className="grid-12 mt-16 gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <Label className="text-paper/50">La presentazione</Label>
              <h2 className="t-h2 mt-6">Conferenza stampa</h2>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
              <Prose className="text-paper/75">
                <p>Abbiamo inoltre curato la conferenza stampa di presentazione del progetto, ospitata nell'ambito del festival Dietro il Paesaggio – Rodio Mediterraneo Interiore, con la partecipazione e l'intervento di Roberto Fico.</p>
              </Prose>
              <div className="mt-8 grid gap-px bg-paper/20 sm:grid-cols-2">
                <div className="bg-ink py-5 sm:pr-5">
                  <span className="t-label flex items-center gap-2 text-signal">
                    <Mark /> Il progetto
                  </span>
                  <p className="mt-3 text-paper">Pisciotta Borgo Vivo: piano di marketing territoriale e presentazione</p>
                </div>
                <div className="bg-ink py-5 sm:pl-5">
                  <span className="t-label text-paper/50">Il contesto</span>
                  <p className="mt-3 text-paper/70">Il festival Dietro il Paesaggio, iniziativa distinta che ha ospitato la presentazione</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-16 grid gap-4 md:grid-cols-3">
            <Figure src="/images/pisciotta.jpg" alt="Pisciotta" className="md:col-span-2 [&>div]:aspect-[16/10]" />
            <Placeholder tone="ink" label="Immagini della presentazione" className="aspect-[4/3] md:aspect-auto" />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="shell grid-12 gap-y-12">
          <Reveal className="col-span-4 md:col-span-8 lg:col-span-5">
            <p className="t-h3">Un modo concreto di lavorare sul marketing territoriale, partendo dall'identità dei luoghi e delle comunità per costruire una direzione capace di tenere insieme cultura, turismo e opportunità di sviluppo locale.</p>
          </Reveal>
          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <KeyFacts
              items={[
                ['Ambito', 'Marketing territoriale, borghi e comunità'],
                ['Territorio', 'Pisciotta e i suoi borghi'],
                ['Ruolo Qcore', 'Piano marketing, comunicazione, video branding, sito web, social, materiali pubblicitari ed evento di presentazione'],
                ['Focus strategico', 'Identità, comunità, cultura, turismo e sviluppo locale'],
              ]}
            />
          </div>
        </div>
      </section>

      <NextCase current="/marketing-territoriale/pisciotta-borgo-vivo/" />
    </>
  )
}
