import { IMG } from './site'

export interface Certificate {
  id: string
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
    title: 'CNAS Laboratory Test Report 2026FL017',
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
        value: 'Belt speed (thickening/pressing), tracking deviation (thickening/pressing), sound pressure noise, roller rotation, tracking responsiveness, limit protection, pneumatic seal tightness, insulation resistance, bearing temperature & rise',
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
    title: 'Wuxi Headquarters Entrance',
    caption: 'No. 229 Xida Road, Meicun Industrial Park entrance monument in Xinwu District, Wuxi.',
    src: IMG.scenes.gate,
  },
  {
    id: 'factory-exterior',
    category: 'facility',
    title: 'Manufacturing Complex Exterior',
    caption: 'In-house fabrication complex in Wuxi dedicated to stainless steel machining, welding, and factory acceptance testing.',
    src: IMG.scenes.factoryExterior,
  },
  {
    id: 'workshop-bay',
    category: 'facility',
    title: '10-Ton Crane Bay & Export Crating',
    caption: 'Finished dewatering skids wrapped alongside ISPM export wooden crates inside the main hall.',
    src: IMG.scenes.workshopBay,
  },
  {
    id: 'inspect-dual-troughs',
    category: 'inspection',
    title: 'Client Inspection — Screw Conveyors & Bridge Trusses',
    caption: 'Overseas buyers and Jindi engineers reviewing dual stainless steel screw troughs and scraper trusses.',
    src: IMG.scenes.inspectDualTroughs,
  },
  {
    id: 'inspect-walkaround',
    category: 'inspection',
    title: 'Client Inspection — Stainless Drum & Belt Press',
    caption: 'Joint factory walkthrough inspecting weld finish, drum concentricity, and hydraulic headers.',
    src: IMG.scenes.inspectWalkaround,
  },
  {
    id: 'inspect-electrical',
    category: 'inspection',
    title: 'Electrical & Pneumatic Pre-Shipment Check',
    caption: 'Engineers verifying control cabinet wiring and pneumatic belt-tracking loops prior to dispatch.',
    src: IMG.scenes.inspectElectrical,
  },
  {
    id: 'site-delegation',
    category: 'inspection',
    title: 'International Engineering Delegation Site Audit',
    caption: 'Seven international and domestic project engineers beside a multi-bay stainless thickener walkway.',
    src: IMG.scenes.sitePlatformDelegation,
  },
  {
    id: 'expo-team',
    category: 'exhibition',
    title: 'IE Expo China Booth W4-D17 Engineering Team',
    caption: 'Wuxi Jindi technical specialists greeting utility engineers and EPC buyers at IE Expo Shanghai.',
    src: IMG.scenes.expoTeam,
  },
  {
    id: 'expo-consult',
    category: 'exhibition',
    title: 'Exhibition Application Consultations',
    caption: 'Live process discussions matching screen apertures and belt press widths to industrial effluents.',
    src: IMG.scenes.expoConsult,
  },
  {
    id: 'expo-roundtable',
    category: 'exhibition',
    title: 'Project Sizing Roundtable at Booth W4-D17',
    caption: 'Buyers reviewing flow curves and cake dryness metrics next to live demonstration equipment.',
    src: IMG.scenes.expoRoundtable,
  },
  {
    id: 'expo-facade',
    category: 'exhibition',
    title: 'Three-Stage Dewatering & Drying Schematic Booth',
    caption: 'System schematic backdrop illustrating primary dewatering, deep squeezing, and thermal reduction.',
    src: IMG.scenes.expoFacade,
  },
  {
    id: 'expo-drum-demo',
    category: 'exhibition',
    title: 'Live Rotary Drum Screen Demonstration',
    caption: 'Stainless steel rotary wedgewire drum cutaway inspected by visiting municipal operators.',
    src: IMG.scenes.expoDrumDemo,
  },
]

export const pathways = [
  { id: 'A', title: 'Screening', body: 'Fine drum screens remove fibers and coarse solids from raw wastewater or sludge streams.' },
  { id: 'B', title: 'Clarification', body: 'Lamella clarifiers and scraper systems separate settleable solids and discharge sludge cleanly.' },
  { id: 'C', title: 'Conditioning', body: 'Polymer and chemical dosing units condition sludge for fast free-water release.' },
  { id: 'D', title: 'Thickening', body: 'Gravity belt and rotary drum thickeners raise dilute solids concentration before pressing.' },
  { id: 'E', title: 'Dewatering', body: 'Multi-roller and high-pressure belt filter presses produce stackable sludge cake.' },
  { id: 'F', title: 'Thermal drying', body: 'Closed-loop heat-pump belt dryers reduce cake mass down to 10–30% dry granules.' },
]

export const personas = [
  { title: 'Design Institutes / Engineering Advisors', body: 'Equipment selection data, footprint dimensions, motor loads, and national standards references for tender packages.' },
  { title: 'Plant End-User Technical Teams', body: 'Operating parameters, enclosed maintenance access, and wear-part coordination for continuous plant operation.' },
  { title: 'Wastewater EPC Contractors', body: 'Predictable 60-day custom build schedules, seaworthy export crating, and FAT inspection documentation.' },
  { title: 'Sludge Dewatering Line Retrofits', body: 'High-pressure dewatering additions, thickener upgrades, and closed-loop dryers fitted into existing sludge rooms.' },
]

export const faqGroups = [
  {
    title: 'Procurement & Delivery',
    items: [
      { q: 'What is the minimum order quantity?', a: 'MOQ is 1 unit. Custom OEM and ODM stainless fabrications are built to project drawings.' },
      { q: 'What are typical lead times?', a: 'Standard delivery is 30–60 days, anchored on a 60 calendar day custom fabrication schedule for up to 20 sets per month.' },
      { q: 'Which regions do you export to?', a: 'Equipment is supplied across North America, Russia, the Middle East, Southeast Asia, and West Asia.' },
      { q: 'Are third-party inspections supported before shipment?', a: 'Yes. Factory acceptance runs, client walkthroughs, and third-party inspection reports are supported prior to crating.' },
    ],
  },
  {
    title: 'Engineering & Standards',
    items: [
      { q: 'What data helps size a belt filter press or thickener?', a: 'Share sludge source, influent dry solids concentration (%), daily hydraulic flow (m³/h or m³/d), target cake moisture (%), and room height.' },
      { q: 'Which Chinese machinery standards govern your designs?', a: 'Jindi principals presided over drafting JB/T 10502 and JB/T 8102. Model DNY2000C passed 11 JB/T 8102-2008 tests under CNAS Report 2026FL017.' },
      { q: 'Can standard units handle corrosive industrial wastewater?', a: 'Wetted frames, drums, and splash panels are selectable in SS304, SS316L, or Duplex 2205 steel, with UPVC/PVDF manifolds for dosing skids.' },
    ],
  },
]
