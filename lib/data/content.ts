import { IMG } from './site'

export interface Certificate {
  id: string
  group: 'iso' | 'cnas'
  title: string
  standard: string
  image: string
  secondaryImage?: string
  secondaryCaption?: string
  rows: { label: string; value: string }[]
  summary: string
}

export const certificates: Certificate[] = [
  {
    id: 'iso-9001',
    group: 'iso',
    title: 'ISO 9001:2015 Quality Management System',
    standard: 'ISO 9001:2015 / GB/T 19001-2016',
    image: IMG.iso9001,
    summary: 'Quality management system covering the design and production of sewage treatment equipment.',
    rows: [
      { label: 'Certificate No.', value: '79626Q00477R101' },
      { label: 'Organization Code', value: '91320214570333587R' },
      { label: 'Standard', value: 'GB/T 19001-2016 / ISO 9001:2015' },
      { label: 'Scope', value: 'The design and production of sewage treatment equipment' },
      { label: 'Initial Date', value: 'Feb 15, 2023 · Re-issued Oct 30, 2026' },
      { label: 'Valid Until', value: 'Feb 14, 2029' },
      { label: 'Certification Body', value: 'Zhonghong Certification (Jiangsu) Co., Ltd.' },
    ],
  },
  {
    id: 'iso-14001',
    group: 'iso',
    title: 'ISO 14001:2015 Environmental Management System',
    standard: 'ISO 14001:2015 / GB/T 24001-2016',
    image: IMG.iso14001,
    summary: 'Environmental management system certification governing clean manufacturing at Buildings 2 & 6, No. 229 Xida Road.',
    rows: [
      { label: 'Certificate No.', value: '79626E00259R101' },
      { label: 'Organization Code', value: '91320214570333587R' },
      { label: 'Standard', value: 'GB/T 24001-2016 / ISO 14001:2015' },
      { label: 'Scope', value: 'Environmental management for design and production of sewage treatment equipment' },
      { label: 'Initial Date', value: 'Dec 1, 2022 · Re-issued Oct 30, 2026' },
      { label: 'Valid Until', value: 'Nov 30, 2028' },
      { label: 'Certification Body', value: 'Zhonghong Certification (Jiangsu) Co., Ltd.' },
    ],
  },
  {
    id: 'iso-45001',
    group: 'iso',
    title: 'ISO 45001:2018 Occupational Health & Safety',
    standard: 'ISO 45001:2018 / GB/T 45001-2020',
    image: IMG.iso45001,
    summary: 'Occupational health and safety management system certification across welding, fabrication, and assembly bays.',
    rows: [
      { label: 'Certificate No.', value: '79626S00252R101' },
      { label: 'Organization Code', value: '91320214570333587R' },
      { label: 'Standard', value: 'GB/T 45001-2020 / ISO 45001:2018' },
      { label: 'Scope', value: 'OHS management for design and production of sewage treatment equipment' },
      { label: 'Initial Date', value: 'Dec 1, 2022 · Re-issued Oct 30, 2026' },
      { label: 'Valid Until', value: 'Nov 30, 2028' },
      { label: 'Certification Body', value: 'Zhonghong Certification (Jiangsu) Co., Ltd.' },
    ],
  },
  {
    id: 'cnas-2026fl017',
    group: 'cnas',
    title: 'Test Report for Belt Filter Press',
    standard: 'JB/T 8102-2008',
    image: IMG.cnasP1,
    secondaryImage: IMG.cnasP2,
    secondaryCaption: 'Page 2 of 7 — 11 verified mechanical, pneumatic, electrical & thermal inspection criteria for Model DNY2000C',
    summary:
      'Independent third-party performance inspection of a DNY2000C Belt Filter Press with Thickener (Serial JDX182801), issued under CMA 240021349861, ilac-MRA, and CNAS L1598.',
    rows: [
      { label: 'Report No.', value: '2026FL017 (7 pages · Sample 2026-017)' },
      { label: 'Testing Institute', value: 'Hefei General Machinery & Electrical Products Inspection Institute Co., Ltd.' },
      { label: 'Accreditation', value: 'CMA 240021349861 · ilac-MRA · CNAS L1598' },
      { label: 'Tested Model', value: 'DNY2000C (Serial No. JDX182801 · Issued Jul 11, 2026)' },
      { label: 'Test Standard', value: 'JB/T 8102-2008' },
      {
        label: '11 Verified Items',
        value: 'Belt speed (thickener / press), belt deviation (thickener / press), noise (sound pressure level), roller rotation flexibility, tracking system flexibility, deviation protection system correctness, pneumatic system tightness, insulation resistance, bearing temperature & bearing temperature rise',
      },
    ],
  },
]

export interface ScenePhoto {
  id: string
  category: 'facility' | 'inspection' | 'exhibition'
  title: string
  caption: string
  src: string
}

export const galleryScenes: ScenePhoto[] = [
  {
    id: 'gate',
    category: 'facility',
    title: 'Production Workshop',
    caption: '',
    src: IMG.scenes.workshopGrating,
  },
  {
    id: 'headquarters-office',
    category: 'facility',
    title: 'Headquarters Office',
    caption: '',
    src: IMG.scenes.headquartersOffice,
  },
  {
    id: 'workshop-bay',
    category: 'facility',
    title: 'Neatly Staged Finished Equipment',
    caption: '',
    src: IMG.scenes.workshopBay,
  },
  {
    id: 'inspect-dual-troughs',
    category: 'inspection',
    title: 'Client FAT',
    caption: 'The African client witnessed the on-site FAT for screw conveyors and sludge scrapers at our factory.',
    src: IMG.scenes.inspectDualTroughs,
  },
  {
    id: 'inspect-walkaround',
    category: 'inspection',
    title: 'Client FAT',
    caption: 'The European client witnessed the on-site FAT for the polymer dosing unit and belt filter press at our factory.',
    src: IMG.scenes.inspectWalkaround,
  },
  {
    id: 'inspect-electrical',
    category: 'inspection',
    title: 'Client FAT',
    caption: 'The African client witnessed the on-site FAT for belt filter presses at our factory.',
    src: IMG.scenes.inspectElectrical,
  },
  {
    id: 'site-delegation',
    category: 'inspection',
    title: 'Client Site Visit — Project Site',
    caption: 'The Middle Eastern client visited the project site to inspect the operating belt filter presses.',
    src: IMG.scenes.sitePlatformDelegation,
  },
  {
    id: 'expo-team',
    category: 'exhibition',
    title: 'Our Technical & Sales Team',
    caption: '',
    src: IMG.scenes.expoTeam,
  },
  {
    id: 'expo-consult',
    category: 'exhibition',
    title: 'Face-to-Face Client Consultation',
    caption: '',
    src: IMG.scenes.expoConsult,
  },
  {
    id: 'expo-roundtable',
    category: 'exhibition',
    title: 'Exhibits Attracting Wide Visitor Interest',
    caption: '',
    src: IMG.scenes.expoRoundtable,
  },
  {
    id: 'expo-facade',
    category: 'exhibition',
    title: 'Technical Exchange with Visitors',
    caption: '',
    src: IMG.scenes.expoFacade,
  },
  {
    id: 'expo-drum-demo',
    category: 'exhibition',
    title: 'Visitors Examining Fabrication Quality of the Rotary Drum Screen',
    caption: '',
    src: IMG.scenes.expoDrumDemo,
  },
]

export const brochures = [
  {
    id: 'sludge-thickening-dewatering',
    title: 'Sludge Thickening and Dewatering System',
    subtitle: 'Belt filter press which is highly suitable for sludge filtration characteristics',
    image: IMG.brochures.sludgeDewatering,
  },
  {
    id: 'drum-screen-outside-in',
    title: 'Drum Screen (Outside-in)',
    subtitle: 'An energy-saving intelligent outside-in flow fine screen',
    image: IMG.brochures.drumOutsideIn,
  },
  {
    id: 'drum-screen-inside-out',
    title: 'Drum Screen (Inside-out)',
    subtitle: 'An inside-out flow fine screen achieving complete screening',
    image: IMG.brochures.drumInsideOut,
  },
] as const

export const pathways = [
  { id: 'A', title: 'Screening', body: 'Fine drum screens remove fibers and coarse solids from raw wastewater or sludge streams.' },
  { id: 'B', title: 'Clarification', body: 'Lamella clarifiers and scraper systems separate settleable solids and discharge sludge cleanly.' },
  { id: 'C', title: 'Conditioning', body: 'Polymer and chemical dosing units condition sludge for fast free-water release.' },
  { id: 'D', title: 'Thickening', body: 'Gravity belt and rotary drum thickeners raise dilute solids concentration before pressing.' },
  { id: 'E', title: 'Dewatering', body: 'Multi-roller and high-pressure belt filter presses produce stackable sludge cake.' },
  { id: 'F', title: 'Thermal drying', body: 'Closed-loop heat-pump belt dryers reduce cake mass down to 10–30% dry granules.' },
]

export const personas = [
  {
    title: 'Design Institutes / Engineering Advisors',
    body: 'JINDI is your trusted advisor for professional process solutions.',
  },
  {
    title: 'Plant End-User Technical Teams',
    body: 'JINDI is your thoughtful operation & maintenance advisor.',
  },
  {
    title: 'Wastewater EPC Contractors',
    body: 'JINDI is your reliable project delivery partner.',
  },
]

export const faqGroups = [
  {
    title: 'Procurement & Delivery',
    items: [
      { q: 'What is the minimum order quantity?', a: 'MOQ is 1 unit. Custom OEM and ODM stainless fabrications are built to project drawings.' },
      { q: 'What are typical lead times?', a: 'Standard delivery is 30–60 days, anchored on a 60 calendar day custom fabrication schedule for up to 20 sets per month.' },
      { q: 'Which regions do you export to?', a: 'Equipment is supplied across Asia, Africa, Europe, and America.' },
      { q: 'Are third-party inspections supported before shipment?', a: 'Yes. Factory acceptance runs, client walkthroughs, and third-party inspection reports are supported prior to crating.' },
    ],
  },
  {
    title: 'Engineering & Standards',
    items: [
      { q: 'What data helps size a belt filter press or thickener?', a: 'Share sludge source, influent dry solids concentration (%), daily hydraulic flow (m³/h or m³/d), target cake moisture (%), and room height.' },
      { q: 'Which Chinese machinery standards govern your designs?', a: 'Jindi principals led the revision of industry standards JB/T 10502 and JB/T 8102. Model DNY2000C passed 11 JB/T 8102-2008 tests under CNAS Report 2026FL017.' },
      { q: 'Can standard units handle corrosive industrial wastewater?', a: 'Wetted frames, drums, and splash panels are selectable in SS304, SS316L, or Duplex 2205 steel, with UPVC/PVDF manifolds for dosing skids.' },
    ],
  },
]
