'use client'

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

export interface QuoteCatalogItem {
  code: string
  slug: string
  name: string
  images: string[]
}

interface QuoteContextValue {
  codes: string[]
  open: boolean
  setOpen: (open: boolean) => void
  add: (code: string) => void
  remove: (code: string) => void
  toggle: (code: string) => void
  has: (code: string) => boolean
  clear: () => void
  findByCode: (code: string) => QuoteCatalogItem | undefined
}

const QuoteContext = createContext<QuoteContextValue | null>(null)

export function QuoteProvider({
  children,
  catalog = [],
}: {
  children: ReactNode
  catalog?: QuoteCatalogItem[]
}) {
  const [codes, setCodes] = useState<string[]>([])
  const [open, setOpen] = useState(false)

  const add = useCallback((code: string) => setCodes((c) => (c.includes(code) ? c : [...c, code])), [])
  const remove = useCallback((code: string) => setCodes((c) => c.filter((x) => x !== code)), [])
  const toggle = useCallback(
    (code: string) => setCodes((c) => (c.includes(code) ? c.filter((x) => x !== code) : [...c, code])),
    [],
  )
  const clear = useCallback(() => setCodes([]), [])

  const byCode = useMemo(() => new Map(catalog.map((item) => [item.code, item])), [catalog])
  const findByCode = useCallback((code: string) => byCode.get(code), [byCode])

  const value = useMemo(
    () => ({
      codes,
      open,
      setOpen,
      add,
      remove,
      toggle,
      has: (code: string) => codes.includes(code),
      clear,
      findByCode,
    }),
    [codes, open, add, remove, toggle, clear, findByCode],
  )

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
}

export function useQuote() {
  const ctx = useContext(QuoteContext)
  if (!ctx) throw new Error('useQuote must be used within QuoteProvider')
  return ctx
}
