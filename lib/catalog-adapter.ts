import type { DbCategory, DbProduct } from './products-db'

export type ProcessStage =
  | 'Pretreatment'
  | 'Clarification'
  | 'Thickening'
  | 'Dewatering'
  | 'Drying'
  | 'Chemical Dosing'

export interface FlowSpec {
  min?: number
  max?: number
  unit: string
  note?: string
}

export interface Product {
  id: string
  code: string
  slug: string
  name: string
  category: string
  categorySlug: string
  stage: ProcessStage
  pathway: string
  tagline: string
  summary: string
  description: string
  overview: string
  images: string[]
  specs: Record<string, string>
  features: string[]
  applications: string[]
  advantages: string[]
  flow: FlowSpec
  power: string
  beltWidthMm: number[]
  highlights: string[]
  details: string[]
  assembly?: 'rds' | 'belt-press' | 'dryer'
  certificationNo: string | null
  standard: string | null
  seoTitle: string | null
  seoDescription: string | null
}

export interface Category {
  id: string
  slug: string
  name: string
  stage: ProcessStage
  pathway: string
  tagline: string
}

const STAGE_BY_CAT: Record<string, { stage: ProcessStage; pathway: string }> = {
  'wastewater-pretreatment-equipment': { stage: 'Pretreatment', pathway: '01' },
  'clarifier-and-sludge-discharge-equipment': { stage: 'Clarification', pathway: '02' },
  'sludge-thickening-equipment': { stage: 'Thickening', pathway: '03' },
  'sludge-dewatering-equipment': { stage: 'Dewatering', pathway: '04' },
  'sludge-drying-equipment': { stage: 'Drying', pathway: '05' },
  'chemical-dosing-equipment': { stage: 'Chemical Dosing', pathway: '06' },
  // Legacy slug fallbacks
  'fine-drum-screen': { stage: 'Pretreatment', pathway: '01' },
  'clarifier-sludge-discharge-equipment': { stage: 'Clarification', pathway: '02' },
  'lamella-clarifier': { stage: 'Clarification', pathway: '02' },
  'mechanical-sludge-thickener': { stage: 'Thickening', pathway: '03' },
  'belt-filter-press': { stage: 'Dewatering', pathway: '04' },
  'belt-filter-press-with-thickener': { stage: 'Dewatering', pathway: '04' },
  'belt-low-temperature-dryer': { stage: 'Drying', pathway: '05' },
  'dosing-unit': { stage: 'Chemical Dosing', pathway: '06' },
}

export const BELT_WIDTH_OPTIONS = [600, 1000, 1500, 2000, 3000] as const

function parseBeltWidths(specs: Record<string, string>): number[] {
  const raw =
    specs['Belt Width'] ||
    specs['Lower Belt Width'] ||
    specs['belt_width'] ||
    ''
  if (!raw) return []
  const matches = [...raw.matchAll(/(\d+(?:\.\d+)?)\s*(?:m\b|mm\b)?/gi)]
    .map((m) => Number(m[1]))
    .filter((n) => Number.isFinite(n))
    .map((n) => (n < 20 ? Math.round(n * 1000) : Math.round(n)))
    .filter((n) => n >= 500 && n <= 3500)
  return [...new Set(matches)].sort((a, b) => a - b)
}

function parseFlow(specs: Record<string, string>): FlowSpec {
  const keys = Object.keys(specs)
  for (const k of keys) {
    if (/throughput|capacity|flow|evaporation|loading|preparation/i.test(k)) {
      const val = specs[k]
      const nums = [...val.matchAll(/(\d[\d,]*(?:\.\d+)?)/g)].map((m) => Number(m[1].replace(/,/g, '')))
      const unitMatch = val.match(/(m³\/h|m³\/\(h·m\)|m³\/\(m²·h\)|t\/d|kg DS\/h|kg DS\/d)/i)
      const unit = unitMatch ? unitMatch[1] : 'm³/h'
      if (nums.length >= 2) {
        return { min: Math.min(...nums), max: Math.max(...nums), unit, note: val }
      }
      if (nums.length === 1) {
        return { min: nums[0], max: nums[0], unit, note: val }
      }
      return { unit, note: val }
    }
  }
  return { unit: 'm³/h', note: specs['Tank Diameter'] || 'Project-matched flow' }
}

function pickPower(specs: Record<string, string>): string {
  for (const [k, v] of Object.entries(specs)) {
    if (/power|kw/i.test(k)) return v
  }
  return 'Configured per model'
}

function resolveAssembly(slug: string, categorySlug: string): 'rds' | 'belt-press' | 'dryer' | undefined {
  if (categorySlug === 'fine-drum-screen' || slug.includes('rds')) return 'rds'
  if (categorySlug === 'belt-low-temperature-dryer' || slug.includes('bd-')) return 'dryer'
  if (
    categorySlug === 'belt-filter-press' ||
    categorySlug === 'belt-filter-press-with-thickener' ||
    categorySlug === 'mechanical-sludge-thickener'
  ) {
    return 'belt-press'
  }
  return undefined
}

export function adaptCategory(c: DbCategory): Category {
  const meta = STAGE_BY_CAT[c.slug] || { stage: 'Dewatering' as ProcessStage, pathway: 'E' }
  return {
    id: c.id,
    slug: c.slug,
    name: c.name,
    stage: meta.stage,
    pathway: meta.pathway,
    tagline: c.description,
  }
}

export function adaptProduct(p: DbProduct): Product {
  const meta = STAGE_BY_CAT[p.categorySlug] || { stage: 'Dewatering' as ProcessStage, pathway: 'E' }
  const code = p.model || p.slug.toUpperCase()
  return {
    id: p.id,
    code,
    slug: p.slug,
    name: p.name,
    category: p.category,
    categorySlug: p.categorySlug,
    stage: meta.stage,
    pathway: meta.pathway,
    tagline: p.description,
    summary: p.description,
    description: p.description,
    overview: p.overview,
    images: (p.gallery.length ? p.gallery : p.imageUrl ? [p.imageUrl] : []).slice(0, 2),
    specs: p.specs,
    features: p.features,
    applications: p.applications,
    advantages: p.advantages,
    flow: parseFlow(p.specs),
    power: pickPower(p.specs),
    beltWidthMm: parseBeltWidths(p.specs),
    highlights: p.features,
    details: p.advantages.length ? p.advantages : p.applications,
    assembly: resolveAssembly(p.slug, p.categorySlug),
    certificationNo: p.certificationNo,
    standard: p.standard,
    seoTitle: p.seoTitle,
    seoDescription: p.seoDescription,
  }
}

export function formatCapacity(p: Product): string {
  if (p.flow.note) return p.flow.note
  if (p.flow.min !== undefined && p.flow.max !== undefined) {
    return p.flow.min === p.flow.max
      ? `${p.flow.min} ${p.flow.unit}`
      : `${p.flow.min}–${p.flow.max} ${p.flow.unit}`
  }
  return p.flow.unit
}

export function formatPower(p: Product): string {
  return p.power || 'Custom'
}

export function getSpecRows(p: Product): { label: string; value: string }[] {
  return Object.entries(p.specs).map(([label, value]) => ({ label, value }))
}
