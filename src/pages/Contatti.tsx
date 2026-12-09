import { useState, type FormEvent, type ReactNode } from 'react'
import { EMAIL } from '../lib/content'
import { Arrow, cx, Label, Mark, Reveal, RiseText } from '../components/ui'

const TOPICS = ['Marketing territoriale', 'Strategia politica e consenso', 'Impresa e posizionamento', "Consulenza e sviluppo d'impresa", 'Altro']
const CHANNELS = ['Email', 'Telefono', 'WhatsApp']

type Errors = Partial<Record<'name' | 'email' | 'phone' | 'topic' | 'message' | 'privacy', string>>

function Field({ label, error, children, hint, htmlFor }: { label: string; error?: string; children: ReactNode; hint?: string; htmlFor?: string }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="t-label flex justify-between text-stone">
        <span>{label}</span>
        {error && <span className="normal-case tracking-normal text-signal">{error}</span>}
      </label>
      {children}
      {hint && <p className="mt-2 text-xs text-stone">{hint}</p>}
    </div>
  )
}

const inputCls = (err?: string) =>
  cx('mt-2 w-full border-b bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-stone-2 focus:border-ink', err ? 'border-signal' : 'border-ink/25')

export default function Contatti() {
  const [errors, setErrors] = useState<Errors>({})
  const [topic, setTopic] = useState('')
  const [channel, setChannel] = useState('Email')
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    if (f.get('website')) return // honeypot: silently drop bots
    const v = (k: string) => String(f.get(k) ?? '').trim()
    const next: Errors = {}
    if (v('name').length < 2) next.name = 'Inserisci nome e cognome'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) next.email = 'Email non valida'
    if (v('phone') && !/^[+\d\s().-]{6,}$/.test(v('phone'))) next.phone = 'Numero non valido'
    if ((channel === 'Telefono' || channel === 'WhatsApp') && !v('phone')) next.phone = 'Necessario per il ricontatto'
    if (!topic) next.topic = 'Seleziona un ambito'
    if (v('message').length < 10) next.message = 'Raccontami qualcosa in più'
    if (!f.get('privacy')) next.privacy = 'Necessario'
    setErrors(next)
    if (Object.keys(next).length === 0) {
      setSent(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <section className="pt-32 pb-24 md:pt-44 md:pb-36">
      <div className="shell">
        <Label className="text-stone">Contatti</Label>
        <h1 className="t-display mt-10 text-[clamp(3.4rem,10vw,9.5rem)]" aria-label="Raccontami il progetto">
          <RiseText text="Raccontami" step={35} />
          <RiseText text="il progetto" delay={350} step={35} className="md:pl-[12%]" />
        </h1>

        <div className="grid-12 mt-16 gap-y-16 md:mt-24">
          <aside className="col-span-4 md:col-span-8 lg:col-span-4">
            <Reveal>
              <p className="t-lead">Non serve avere già tutto chiaro.</p>
              <p className="t-body mt-4 text-ink-3">Serve capire da dove parti, cosa vuoi costruire e quale problema vuoi risolvere. Compila il modulo e ti risponderò appena possibile.</p>
            </Reveal>
            <Reveal delay={100} className="mt-12 border-t border-ink pt-6">
              <p className="text-sm text-stone">Per progetti, collaborazioni o richieste specifiche puoi scrivere anche direttamente via email.</p>
              <a href={`mailto:${EMAIL}`} className="group mt-4 inline-flex items-center gap-3 font-display text-2xl hover:text-signal">
                {EMAIL} <Arrow className="transition-transform group-hover:translate-x-1" />
              </a>
            </Reveal>
          </aside>

          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
            {sent ? (
              <div className="page-enter bg-ink p-8 text-paper md:p-12" role="status">
                <Mark className="!h-4 !w-4" />
                <p className="t-h2 mt-8">Grazie, richiesta inviata.</p>
                <p className="t-body mt-5 max-w-md text-paper/70">Ho ricevuto il tuo messaggio. Ti ricontatterò appena possibile tramite {channel.toLowerCase()}.</p>
                <button type="button" onClick={() => setSent(false)} className="mt-10 border-b border-paper/40 pb-1 text-sm hover:border-signal hover:text-signal">
                  Invia un'altra richiesta
                </button>
              </div>
            ) : (
              <form noValidate onSubmit={onSubmit} className="space-y-10">
                {/* honeypot */}
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="absolute -left-[9999px] h-0 w-0 opacity-0" aria-hidden />

                <div className="grid gap-10 md:grid-cols-2">
                  <Field label="Nome e cognome *" error={errors.name} htmlFor="name">
                    <input id="name" name="name" autoComplete="name" className={inputCls(errors.name)} />
                  </Field>
                  <Field label="Email *" error={errors.email} htmlFor="email">
                    <input id="email" name="email" type="email" autoComplete="email" className={inputCls(errors.email)} />
                  </Field>
                </div>
                <Field label="Telefono" error={errors.phone} htmlFor="phone">
                  <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputCls(errors.phone)} />
                </Field>

                <fieldset>
                  <legend className="t-label flex w-full justify-between text-stone">
                    <span>Di cosa vuoi parlarmi? *</span>
                    {errors.topic && <span className="normal-case tracking-normal text-signal">{errors.topic}</span>}
                  </legend>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {TOPICS.map((t) => (
                      <button
                        type="button"
                        key={t}
                        aria-pressed={topic === t}
                        onClick={() => setTopic(t)}
                        className={cx('border px-4 py-3 text-[0.9375rem] transition-colors', topic === t ? 'border-ink bg-ink text-paper' : 'border-ink/20 hover:border-ink')}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <Field label="Raccontami il progetto *" error={errors.message} hint="Puoi indicare il contesto, l'obiettivo, il problema principale o l'idea da sviluppare." htmlFor="message">
                  <textarea id="message" name="message" rows={5} className={cx(inputCls(errors.message), 'resize-y')} />
                </Field>

                <Field label="Hai già una scadenza o un periodo di riferimento?" htmlFor="deadline">
                  <input id="deadline" name="deadline" placeholder="Es. entro la primavera" className={inputCls()} />
                </Field>

                <fieldset>
                  <legend className="t-label text-stone">Come preferisci essere ricontattato?</legend>
                  <div className="mt-4 inline-flex border border-ink/20">
                    {CHANNELS.map((c) => (
                      <button type="button" key={c} aria-pressed={channel === c} onClick={() => setChannel(c)} className={cx('px-5 py-3 text-[0.9375rem] transition-colors', channel === c ? 'bg-ink text-paper' : 'hover:bg-paper-2')}>
                        {c}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div id="privacy" className="scroll-mt-28 border-t border-ink/15 pt-8">
                  <label className="flex cursor-pointer items-start gap-4">
                    <input type="checkbox" name="privacy" className="peer sr-only" />
                    <span className={cx('mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border transition-colors peer-checked:border-ink peer-checked:bg-ink peer-focus-visible:outline-2 peer-focus-visible:outline-signal [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100', errors.privacy ? 'border-signal' : 'border-ink/40')}>
                      <svg viewBox="0 0 12 12" className="h-3 w-3 text-paper" fill="none" aria-hidden>
                        <path d="M2 6l3 3 5-6" stroke="currentColor" strokeWidth="1.6" />
                      </svg>
                    </span>
                    <span className="text-sm leading-relaxed text-ink-3">
                      Ho letto l'informativa privacy e acconsento al trattamento dei dati personali per essere ricontattato in merito alla mia richiesta. *
                      {errors.privacy && <span className="ml-2 text-signal">{errors.privacy}</span>}
                    </span>
                  </label>
                  <details className="group mt-4 ml-9 text-sm text-stone">
                    <summary className="cursor-pointer list-none underline decoration-ink/20 underline-offset-4 hover:text-ink">Leggi l'informativa privacy</summary>
                    <p className="mt-3 max-w-xl leading-relaxed">I dati inseriti nel modulo sono utilizzati esclusivamente per rispondere alla richiesta e non vengono ceduti a terzi. Testo completo dell'informativa ai sensi del Regolamento UE 2016/679 da inserire.</p>
                  </details>
                </div>

                <button type="submit" className="group relative inline-flex items-center gap-4 overflow-hidden bg-signal px-8 py-5 text-paper before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-ink before:transition-transform before:duration-500 before:ease-[var(--ease-out-expo)] hover:before:scale-x-100">
                  <span className="relative">Invia richiesta</span>
                  <Arrow className="relative transition-transform duration-500 group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
