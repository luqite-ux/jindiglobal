export type Locale = 'en'
export const DEFAULT_LOCALE: Locale = 'en'
export type Localized<T> = Record<Locale, T>
export const localize = <T,>(value: Localized<T>, locale: Locale = DEFAULT_LOCALE): T => value[locale]

const R2 = 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/tenants/jindiglobal'

export const IMG = {
  logo: `${R2}/v3-261216/logo-jindi-v3.png`,
  mark: `${R2}/v3-261216/favicon-jindi-v3.png`,
  banner1: `${R2}/v2-261215/hero-1-scraper.jpg`,
  banner2: `${R2}/v2-261215/hero-2-workshop.jpg`,
  banner3: `${R2}/v2-261215/hero-3-dny5.jpg`,
  iso9001: `${R2}/certs/70aea196c890b2a8da6edcd7.jpg`,
  iso14001: `${R2}/certs/0b7d890f53dbb509f4dbf970.jpg`,
  iso45001: `${R2}/certs/2a3a20892eae41f6b2245196.jpg`,
  cnasP1: `${R2}/certs/013c2fe8f82587cc50c844c1.jpg`,
  cnasP2: `${R2}/certs/33158cbce6740588eba974b9.jpg`,
  real: {
    workshopWide: `${R2}/v2-real/scene-workshop-wide.jpg`,
    scraperWorkshop: `${R2}/v2-real/scene-scraper-workshop.jpg`,
    drumScreen: `${R2}/v4-261223/cat-01-drum-screen.webp`,
    highDensityClarifier: `${R2}/v2-261215/cat-02-clarifier.jpg`,
    thickenerCover: `${R2}/v4-261223/cat-03-thickener.webp`,
    beltPress: `${R2}/v4-261223/cat-04-dewatering.webp`,
    beltDryer: `${R2}/v4-261223/cat-05-drying.webp`,
    chemicalDosing: `${R2}/v4-261223/cat-06-dosing.webp`,
  },
  brochures: {
    sludgeDewatering: `${R2}/v2-261215/brochure-sludge-dewatering.jpg`,
    drumOutsideIn: `${R2}/v2-261215/brochure-drum-outside-in.jpg`,
    drumInsideOut: `${R2}/v2-261215/brochure-drum-inside-out.jpg`,
  },
  motion: {
    dn2500Thickener: `${R2}/v2-real/motion-dn2500-thickener.webp`,
    dnyCakeDischarge: `${R2}/v2-real/motion-dny-cake-discharge.webp`,
    dygHighPressure: `${R2}/v2-real/motion-dyg-high-pressure.webp`,
  },
  scenes: {
    gate: `${R2}/scenes/24cfbeaeb303fb4ec46c7a75.jpg`,
    factoryExterior: `${R2}/v2-261215/factory-exterior-clean.jpg`,
    headquartersOffice: `${R2}/v2-261215/headquarters-office-7.jpg`,
    workshopBay: `${R2}/scenes/07e96227da0eb386f0fe08fa.jpg`,
    workshopGrating: `${R2}/v3-261219/workshop-production-grating.webp`,
    refContainerWwtp: `${R2}/v3-261219/ref-container-wwtp.webp`,
    inspectDualTroughs: `${R2}/scenes/5e4bbef35d965bda8b2aafaf.jpg`,
    inspectWalkaround: `${R2}/v2-261215/fat-european-6.jpg`,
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
  tagline: 'REFINE THE ORDINARY, INSPIRE THE PROCESS',
  address: 'No. 229 Xida Road, Meicun Industrial Park, Xinwu District, Wuxi City, Jiangsu Province, China',
  phones: [
    { display: '+86 139 5157 6026', href: 'tel:+8613951576026' },
    { display: '+86 150 0618 7827', href: 'tel:+8615006187827' },
    { display: '+86 510 82023435', href: 'tel:+8651082023435' },
  ],
  email: 'info@jindiglobal.com',
  incorporated: 'March 3, 2011',
  social: {
    facebook: 'https://www.facebook.com/share/1CG1YcGdhA/?mibextid=wwXIfr',
    instagram: 'https://www.instagram.com/wuxijindi7?lqvp=ZzU4dW5weG44dHlv&utm_source=qr',
    tiktok: 'https://www.tiktok.com/@wuxi.jindi?_r=1&_t=ZP-9BbzFS9Ju6J',
    linkedin: 'https://www.linkedin.com/in/wuxi-jindi-3b56bb451?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
    youtube: 'https://www.youtube.com/@WuxiJindi',
    x: 'https://x.com/wuxijindi?s=11',
  },
  description:
    'Wuxi Jindi Environmental Technic Co., Ltd. engineers and manufactures municipal and industrial sludge dewatering equipment: fine drum screens, clarifiers, belt thickeners, belt filter presses, dosing units, and low-temperature belt dryers.',
} as const

export const NAV: { label: Localized<string>; href: string; mega?: boolean }[] = [
  { label: { en: 'Home' }, href: '/' },
  { label: { en: 'Products' }, href: '/products', mega: true },
  { label: { en: 'References' }, href: '/references' },
  { label: { en: 'About Us' }, href: '/about' },
  { label: { en: 'Dynamic' }, href: '/news' },
  { label: { en: 'Download' }, href: '/download' },
  { label: { en: 'Contact' }, href: '/contact' },
]

export const HERITAGE_STATS = [
  { value: '30+ Years Experience' },
  { value: 'Led the revision of industry standard (JB/T 10502 & JB/T 8102)' },
  { value: '6 Product Lines' },
  { value: 'ISO Management System Certification' },
  { value: 'In-House Manufacturing Facility' },
  { value: 'CNAS-Lab Tested Products' },
] as const

export const MANUFACTURING = {
  buildings: 'Wuxi In-House Manufacturing Facility',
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
  'Asia',
  'Africa',
  'Europe',
  'America',
] as const
