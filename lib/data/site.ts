export type Locale = 'en'
export const DEFAULT_LOCALE: Locale = 'en'
export type Localized<T> = Record<Locale, T>
export const localize = <T,>(value: Localized<T>, locale: Locale = DEFAULT_LOCALE): T => value[locale]

const R2 = 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/tenants/jindiglobal'

export const IMG = {
  logo: `${R2}/brand/9da554d97d905891c23a98f7.png`,
  mark: `${R2}/brand/a47d8e856e5b6cf101f7de91.png`,
  banner1: `${R2}/v2-real/hero-1-workshop-dn.jpg`,
  banner2: `${R2}/v2-real/hero-2-clarifier-field.jpg`,
  banner3: `${R2}/v2-real/hero-3-industrial-plant.jpg`,
  iso9001: `${R2}/certs/70aea196c890b2a8da6edcd7.jpg`,
  iso14001: `${R2}/certs/0b7d890f53dbb509f4dbf970.jpg`,
  iso45001: `${R2}/certs/2a3a20892eae41f6b2245196.jpg`,
  cnasP1: `${R2}/certs/013c2fe8f82587cc50c844c1.jpg`,
  cnasP2: `${R2}/certs/33158cbce6740588eba974b9.jpg`,
  real: {
    workshopWide: `${R2}/v2-real/scene-workshop-wide.jpg`,
    scraperWorkshop: `${R2}/v2-real/scene-scraper-workshop.jpg`,
    drumScreen: `${R2}/v2-real/scene-drum-screen.jpg`,
    highDensityClarifier: `${R2}/v2-real/scene-high-density-clarifier.jpg`,
    beltPress: `${R2}/v2-real/scene-belt-press.jpg`,
    beltDryer: `${R2}/v2-real/scene-belt-dryer.jpg`,
  },
  motion: {
    dn2500Thickener: `${R2}/v2-real/motion-dn2500-thickener.webp`,
    dnyCakeDischarge: `${R2}/v2-real/motion-dny-cake-discharge.webp`,
    dygHighPressure: `${R2}/v2-real/motion-dyg-high-pressure.webp`,
  },
  scenes: {
    gate: `${R2}/scenes/24cfbeaeb303fb4ec46c7a75.jpg`,
    factoryExterior: `${R2}/scenes/8d403dfd9c9ebceb7e9259e0.jpg`,
    workshopBay: `${R2}/scenes/07e96227da0eb386f0fe08fa.jpg`,
    inspectDualTroughs: `${R2}/scenes/5e4bbef35d965bda8b2aafaf.jpg`,
    inspectWalkaround: `${R2}/scenes/8aa61c7ade99e5305fe36b84.jpg`,
    inspectElectrical: `${R2}/scenes/1f67a8cc6e2c407bfe6a418d.jpg`,
    sitePlatformDelegation: `${R2}/scenes/ba1e1b6ac301357e5f745035.jpg`,
    expoTeam: `${R2}/scenes/05e98d6384ee769d107e0e83.jpg`,
    expoConsult: `${R2}/scenes/17f933713371cda898c55a30.jpg`,
    expoRoundtable: `${R2}/scenes/dcd236ac17d968a0e5af7994.jpg`,
    expoFacade: `${R2}/scenes/5d55caa5e6ad641c799c095b.jpg`,
    expoDrumDemo: `${R2}/scenes/95c83a1ef51421e000e79f3d.jpg`,
  },
} as const

export const SITE = {
  legalName: 'Wuxi Jindi Environmental Technic Co., Ltd.',
  companyEn: 'Wuxi Jindi Environmental Technic Co., Ltd.',
  brand: 'JINDI ENVIRONMENTAL',
  brandEn: 'Wuxi Jindi Environmental Technic',
  shortBrand: 'JINDI',
  domain: 'jindiglobal.com',
  url: 'https://jindiglobal.com',
  tagline: 'Three decades of municipal and industrial sludge dewatering, screening, clarification, and low-temperature drying systems.',
  address: 'No. 229 Xida Road, Meicun Industrial Park, Xinwu District, Wuxi City, Jiangsu Province, China',
  phones: [
    { display: '+86 139 5157 6026', href: 'tel:+8613951576026' },
    { display: '+86 150 0618 7827', href: 'tel:+8615006187827' },
  ],
  email: 'info@jindiglobal.com',
  incorporated: 'March 3, 2011',
  description:
    'Wuxi Jindi Environmental Technic Co., Ltd. engineers and manufactures municipal and industrial sludge dewatering equipment: fine drum screens, clarifiers, belt thickeners, belt filter presses, dosing units, and low-temperature belt dryers.',
} as const

export const NAV: { label: Localized<string>; href: string; mega?: boolean }[] = [
  { label: { en: 'Home' }, href: '/' },
  { label: { en: 'Products' }, href: '/products', mega: true },
  { label: { en: 'Cases' }, href: '/cases' },
  { label: { en: 'Quality' }, href: '/quality' },
  { label: { en: 'About' }, href: '/about' },
  { label: { en: 'News' }, href: '/news' },
  { label: { en: 'Contact' }, href: '/contact' },
]

export const HERITAGE_STATS = [
  { value: '30+ Years', label: 'Wastewater & sludge equipment manufacturing heritage' },
  { value: 'JB/T 10502 & 8102', label: 'Industry standards presided over by our principals' },
  { value: '6 Product Lines', label: 'Pretreatment through drying & chemical dosing' },
  { value: 'ISO & CNAS', label: 'Certified management systems & third-party lab testing' },
  { value: 'In-House Plant', label: 'Direct factory fabrication, assembly & pre-shipment testing' },
  { value: '15 Years', label: 'Design service life' },
] as const

export const MANUFACTURING = {
  buildings: 'Wuxi In-House Manufacturing Base',
  monthlyOutput: '20 sets / month',
  leadTime: '30–60 days standard delivery',
  buildSchedule: '60 calendar days build schedule',
  designLife: '15-year design service life',
  moq: 'MOQ 1 unit',
  equipment: [
    'CNC plate cutting & forming',
    'Precision roller frame fabrication',
    'Stainless steel TIG / MIG / laser welding',
    'Hydraulic & pneumatic assembly',
    'PLC electrical control integration',
    'Pre-shipment factory acceptance testing',
  ],
}

export const EXPORT_REGIONS = [
  'North America',
  'Russia',
  'Middle East',
  'Southeast Asia',
  'West Asia',
] as const
