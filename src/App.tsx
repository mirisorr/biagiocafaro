import { useEffect, type ComponentType } from 'react'
import { RouterProvider, useRouter } from './lib/router'
import { SEO } from './lib/content'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Imprese from './pages/Imprese'
import Qcore from './pages/Qcore'
import Elaion from './pages/Elaion'
import Consulenza from './pages/Consulenza'
import Politica from './pages/Politica'
import Ascea from './pages/Ascea'
import Positano from './pages/Positano'
import Territori from './pages/Territori'
import Rotta from './pages/Rotta'
import Pisciotta from './pages/Pisciotta'
import Horizon from './pages/Horizon'
import ChiSono from './pages/ChiSono'
import Contatti from './pages/Contatti'
import NotFound from './pages/NotFound'

/* tone: header text colour over the opening section of each page */
const ROUTES: Record<string, { C: ComponentType; tone?: 'light' }> = {
  '/': { C: Home },
  '/imprese/': { C: Imprese },
  '/imprese/qcore/': { C: Qcore },
  '/imprese/elaion/': { C: Elaion, tone: 'light' },
  '/imprese/consulenza-sviluppo-impresa/': { C: Consulenza },
  '/strategia-politica/': { C: Politica },
  '/strategia-politica/ascea-futura-stefano-sansone/': { C: Ascea, tone: 'light' },
  '/strategia-politica/super-positano-gabriella-guida/': { C: Positano },
  '/marketing-territoriale/': { C: Territori },
  '/marketing-territoriale/rotta-dei-focei/': { C: Rotta, tone: 'light' },
  '/marketing-territoriale/pisciotta-borgo-vivo/': { C: Pisciotta, tone: 'light' },
  '/marketing-territoriale/cilento-horizon/': { C: Horizon, tone: 'light' },
  '/chi-sono/': { C: ChiSono },
  '/contatti/': { C: Contatti },
}

function Shell() {
  const { path } = useRouter()
  const route = ROUTES[path]
  const Page = route?.C ?? NotFound

  // SEO metadata per page
  useEffect(() => {
    const meta = SEO[path] ?? { title: 'Pagina non trovata | Biagio Cafaro', description: '' }
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  }, [path])

  // Progressive reveals for the current page
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    const t = window.setTimeout(() => document.querySelectorAll('[data-reveal]:not(.is-in),[data-reveal-img]:not(.is-in)').forEach((el) => io.observe(el)), 0)
    return () => {
      clearTimeout(t)
      io.disconnect()
    }
  }, [path])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Vai al contenuto
      </a>
      <Header tone={route?.tone} />
      <main id="main" key={path} className="page-enter">
        <Page />
      </main>
      <Footer showClosing={path !== '/contatti/'} />
    </>
  )
}

export default function App() {
  return (
    <RouterProvider>
      <Shell />
    </RouterProvider>
  )
}
