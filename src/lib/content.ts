/* Shared navigation, SEO and project data, sourced from
   "Biagio Cafaro — Progetto completo del sito personale, v3.0". */

export type Area = 'impresa' | 'politica' | 'territori'

export const AREAS: Record<Area, { n: string; label: string; short: string; to: string }> = {
  impresa: { n: '01', label: 'Impresa e posizionamento', short: 'Impresa', to: '/imprese/' },
  politica: { n: '02', label: 'Strategia politica e consenso', short: 'Politica', to: '/strategia-politica/' },
  territori: { n: '03', label: 'Marketing territoriale', short: 'Territori', to: '/marketing-territoriale/' },
}

export const NAV = [
  {
    area: 'impresa' as Area,
    children: [
      { label: 'Qcore', to: '/imprese/qcore/' },
      { label: 'Elaion', to: '/imprese/elaion/' },
      { label: "Consulenza e sviluppo d'impresa", to: '/imprese/consulenza-sviluppo-impresa/' },
    ],
  },
  {
    area: 'politica' as Area,
    children: [
      { label: 'Direzione Campania / Luca Cascone', to: '/strategia-politica/#cascone' },
      { label: 'Ascea Futura / Stefano Sansone', to: '/strategia-politica/ascea-futura-stefano-sansone/' },
      { label: 'SuPer Positano / Gabriella Guida', to: '/strategia-politica/super-positano-gabriella-guida/' },
    ],
  },
  {
    area: 'territori' as Area,
    children: [
      { label: 'La Rotta dei Focei', to: '/marketing-territoriale/rotta-dei-focei/' },
      { label: 'Pisciotta Borgo Vivo', to: '/marketing-territoriale/pisciotta-borgo-vivo/' },
      { label: 'Cilento Horizon', to: '/marketing-territoriale/cilento-horizon/' },
    ],
  },
]

export type Project = {
  slug: string
  name: string
  area: Area
  to: string
  /* Optional: without an image the card shows only its colour (placeholder) */
  image?: string
  color: string
  kicker: string
  role: string
  text: string
  year?: string
}

export const PROJECTS: Project[] = [
  {
    slug: 'qcore',
    name: 'Qcore',
    area: 'impresa',
    to: '/imprese/qcore/',
    image: '/images/qcore-team.jpg',
    color: 'var(--color-qcore)',
    kicker: "Costruire un'impresa nel Cilento",
    role: 'Fondatore · direzione aziendale',
    year: '2022 — oggi',
    text: "L'agenzia fondata nel 2022: da web agency a struttura con competenze interne di branding, comunicazione, strategia e sviluppo digitale.",
  },
  {
    slug: 'elaion',
    name: 'Elaion',
    area: 'impresa',
    to: '/imprese/elaion/',
    image: '/images/elaion.jpg',
    color: 'var(--color-elaion)',
    kicker: "Dall'idea imprenditoriale al mercato",
    role: 'Imprenditore · concept e posizionamento',
    year: 'Apertura estate 2026',
    text: "Il recupero di un vecchio frantoio ad Ascea Paese, nel territorio dell'antica Elea-Velia, trasformato in un'esperienza di ospitalità contemporanea.",
  },
  {
    slug: 'consulenza',
    name: 'Farmacia San Vito',
    area: 'impresa',
    to: '/imprese/consulenza-sviluppo-impresa/',
    image: '/images/consulenza.jpg',
    color: 'var(--color-sanvito)',
    kicker: 'Dalla consulenza personale al coinvolgimento di Qcore',
    role: 'Consulenza strategica · poi Qcore',
    year: '2022 — 2024',
    text: "Crescita del fatturato del 300% e l'e-commerce tra le prime 50 farmacie online italiane secondo Ecommerce Italia.",
  },
  {
    slug: 'confartigianato',
    name: 'Confartigianato Salerno',
    area: 'impresa',
    to: '/imprese/consulenza-sviluppo-impresa/#confartigianato',
    color: 'var(--color-ink-3)',
    kicker: 'Innovation Manager e sviluppo di progetti imprenditoriali',
    role: 'Consulenza · Innovation Manager',
    year: '2020 — 2021',
    text: "L'affiancamento delle imprese tra obiettivi aziendali, strumenti digitali e possibilità concrete di sviluppo.",
  },
  {
    slug: 'nola-ferramenta',
    name: 'Nola Ferramenta',
    area: 'impresa',
    to: '/imprese/consulenza-sviluppo-impresa/#nola',
    color: 'var(--color-ink-3)',
    kicker: 'Strategia e-commerce',
    role: 'Consulenza strategica · e-commerce',
    year: '2020 — 2021',
    text: 'Una strategia e-commerce avviata poco prima del Covid e rivista rapidamente per rispondere a un mercato profondamente cambiato.',
  },
  {
    slug: 'in-reception',
    name: 'In Reception',
    area: 'impresa',
    to: '/imprese/consulenza-sviluppo-impresa/#in-reception',
    color: 'var(--color-ink-3)',
    kicker: "Innovazione digitale e servizi per l'ospitalità",
    role: 'Strategia di lancio · posizionamento digitale',
    year: '2016 — 2017',
    text: 'Il lancio di un software gestionale per strutture ricettive: oltre 12.500 sessioni mensili dalla ricerca organica.',
  },
  {
    slug: 'luca-cascone',
    name: 'Luca Cascone',
    area: 'politica',
    to: '/strategia-politica/#cascone',
    color: 'var(--color-ink)',
    kicker: '#DirezioneCampania',
    role: 'Project manager · in Alab Agency',
    year: '2018 — 2020',
    text: 'La comunicazione politico-istituzionale di un consigliere regionale della Campania, fino alla riconferma alle regionali 2020.',
  },
  {
    slug: 'ascea-futura',
    name: 'Ascea Futura',
    area: 'politica',
    to: '/strategia-politica/ascea-futura-stefano-sansone/',
    image: '/images/ascea-piazza.jpg',
    color: 'var(--color-ascea)',
    kicker: 'Sicura. Smart. Sostenibile.',
    role: 'Strategia elettorale · consulenza politica',
    year: '2024 — oggi',
    text: 'La campagna di Stefano Sansone per le amministrative 2024: tenere insieme continuità e rinnovamento. Vittoria elettorale.',
  },
  {
    slug: 'super-positano',
    name: 'SuPer Positano',
    area: 'politica',
    to: '/strategia-politica/super-positano-gabriella-guida/',
    image: '/images/positano.jpg',
    color: 'var(--color-positano)',
    kicker: 'Meriti di viverla',
    role: 'Strategia elettorale · comunicazione politica',
    year: '2026',
    text: "Un'alternativa riconoscibile a un'amministrazione alla guida del Comune da sedici anni. Vittoria alle comunali 2026.",
  },
  {
    slug: 'rotta-dei-focei',
    name: 'La Rotta dei Focei',
    area: 'territori',
    to: '/marketing-territoriale/rotta-dei-focei/',
    image: '/images/velia.jpg',
    color: 'var(--color-focei)',
    kicker: 'Identità culturale e relazioni nel Mediterraneo',
    role: 'Progetto con Qcore',
    text: "Dalla storia dell'antica Elea-Velia a una rete internazionale con Focea, Aleria, Saronikos, L'Escala e Marsiglia.",
  },
  {
    slug: 'pisciotta',
    name: 'Pisciotta Borgo Vivo',
    area: 'territori',
    to: '/marketing-territoriale/pisciotta-borgo-vivo/',
    image: '/images/pisciotta.jpg',
    color: 'var(--color-pisciotta)',
    kicker: 'Quando un paese torna a essere comunità',
    role: 'Progetto con Qcore · PNRR',
    text: 'Il concept «Paesaggi da Vivere»: brand, strategia e piano di marketing per Pisciotta e i suoi paesi.',
  },
  {
    slug: 'cilento-horizon',
    name: 'Cilento Horizon',
    area: 'territori',
    to: '/marketing-territoriale/cilento-horizon/',
    image: '/images/cilento-horizon.jpg',
    color: 'var(--color-horizon)',
    kicker: 'Live Beyond',
    role: 'Progetto Qcore · cofinanziato Regione Campania',
    text: 'Una piattaforma per iniziare a scoprire e vivere il Cilento già prima di raggiungerlo, tra virtual tour e intelligenza artificiale.',
  },
]

/* Ordered sequence used for "next case" navigation between case studies */
export const CASES = [
  { name: 'Qcore', to: '/imprese/qcore/', area: 'impresa' as Area, image: '/images/qcore-team.jpg' },
  { name: 'Elaion', to: '/imprese/elaion/', area: 'impresa' as Area, image: '/images/elaion.jpg' },
  { name: "Consulenza e sviluppo d'impresa", to: '/imprese/consulenza-sviluppo-impresa/', area: 'impresa' as Area, image: '/images/consulenza.jpg' },
  { name: 'Ascea Futura', to: '/strategia-politica/ascea-futura-stefano-sansone/', area: 'politica' as Area, image: '/images/ascea-piazza.jpg' },
  { name: 'SuPer Positano', to: '/strategia-politica/super-positano-gabriella-guida/', area: 'politica' as Area, image: '/images/positano.jpg' },
  { name: 'La Rotta dei Focei', to: '/marketing-territoriale/rotta-dei-focei/', area: 'territori' as Area, image: '/images/velia.jpg' },
  { name: 'Pisciotta Borgo Vivo', to: '/marketing-territoriale/pisciotta-borgo-vivo/', area: 'territori' as Area, image: '/images/pisciotta.jpg' },
  { name: 'Cilento Horizon', to: '/marketing-territoriale/cilento-horizon/', area: 'territori' as Area, image: '/images/cilento-horizon.jpg' },
]

export const SEO: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Biagio Cafaro | Marketing Manager per imprese, politica e territori',
    description: 'Marketing manager per imprese, politica e territori - strategia, posizionamento, consenso, branding e crescita con Qcore',
  },
  '/imprese/': {
    title: 'Impresa e posizionamento | Biagio Cafaro',
    description: "Esperienze imprenditoriali, consulenza strategica e sviluppo d'impresa, dai progetti proprietari all'affiancamento delle aziende",
  },
  '/imprese/qcore/': {
    title: "Qcore | La costruzione di un'agenzia nel Cilento",
    description: 'Il percorso imprenditoriale di Biagio Cafaro nella costruzione e nello sviluppo di Qcore, agenzia di branding e marketing nata nel Cilento',
  },
  '/imprese/elaion/': {
    title: 'Elaion | Dal concept allo sviluppo imprenditoriale',
    description: "Elaion, il progetto di ospitalità sviluppato da Biagio Cafaro ad Ascea, dal concept e dal posizionamento alla costruzione dell'offerta e al mercato",
  },
  '/imprese/consulenza-sviluppo-impresa/': {
    title: "Consulenza e sviluppo d'impresa | Biagio Cafaro",
    description: "Consulenza strategica e sviluppo d'impresa, esperienze con Farmacia San Vito, Confartigianato Salerno, Nola Ferramenta e In Reception",
  },
  '/strategia-politica/': {
    title: 'Strategia politica e campagne elettorali | Biagio Cafaro',
    description: 'Strategia politica, consenso e campagne elettorali, tre percorsi, tre vittorie e tre modi diversi di costruire una visione',
  },
  '/strategia-politica/ascea-futura-stefano-sansone/': {
    title: 'Ascea Futura | Strategia politica per Stefano Sansone',
    description: 'La campagna Ascea Futura con Stefano Sansone, Sicura, Smart, Sostenibile, strategia, visione e consenso',
  },
  '/strategia-politica/super-positano-gabriella-guida/': {
    title: 'SuPer Positano | Strategia politica per Gabriella Guida',
    description: 'La campagna SuPer Positano con Gabriella Guida, Meriti di viverla, vivibilità, comunità e nuova fase politica',
  },
  '/marketing-territoriale/': {
    title: 'Marketing territoriale | Identità, luoghi e sviluppo',
    description: 'Strategie di marketing territoriale per luoghi, comunità e progetti culturali, identità, racconto, sviluppo e valore',
  },
  '/marketing-territoriale/rotta-dei-focei/': {
    title: 'La Rotta dei Focei | Marketing territoriale e cultura',
    description: 'Un progetto di marketing territoriale e culturale che collega Ascea, Elea-Velia, il Cilento e il Mediterraneo',
  },
  '/marketing-territoriale/pisciotta-borgo-vivo/': {
    title: 'Pisciotta Borgo Vivo | Comunità, cultura e territorio',
    description: 'Pisciotta Borgo Vivo è un progetto di marketing territoriale dedicato a comunità, cultura, borghi e nuove possibilità di sviluppo',
  },
  '/marketing-territoriale/cilento-horizon/': {
    title: 'Cilento Horizon | Esperienze immersive e turismo digitale',
    description: 'Cilento Horizon, il progetto di Qcore per esplorare e vivere il Cilento attraverso virtual tour, esperienze immersive e strumenti digitali innovativi.',
  },
  '/chi-sono/': {
    title: 'Chi sono | Biagio Cafaro, Marketing Manager',
    description: 'Biagio Cafaro, marketing manager, filosofia, giornalismo, nuovi media, Qcore e progetti tra territori, politica e impresa',
  },
  '/contatti/': {
    title: 'Contatti | Biagio Cafaro Marketing Manager',
    description: "Contatta Biagio Cafaro per marketing territoriale, strategia politica, consulenza e sviluppo d'impresa, branding e posizionamento",
  },
}

/* Contact email: placeholder on the site's own domain, to be confirmed. */
export const EMAIL = 'info@biagiocafaro.com'
