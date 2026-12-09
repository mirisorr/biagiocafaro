import { Cta } from '../components/ui'

export default function NotFound() {
  return (
    <section className="shell flex min-h-[80svh] flex-col justify-center pt-32">
      <p className="t-label text-stone">404</p>
      <h1 className="t-h1 mt-6 max-w-[14ch]">Questa pagina non ha ancora una direzione.</h1>
      <div className="mt-10">
        <Cta to="/" variant="solid">
          Torna alla home
        </Cta>
      </div>
    </section>
  )
}
