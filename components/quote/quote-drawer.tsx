'use client'

import Link from 'next/link'
import { Trash2 } from 'lucide-react'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { useQuote } from './quote-provider'

export function QuoteDrawer() {
  const { codes, open, setOpen, remove, clear, findByCode } = useQuote()
  const items = codes.map((c) => findByCode(c)).filter((x): x is NonNullable<typeof x> => Boolean(x))

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 border-l border-[#E2E8F0] bg-white p-0 sm:max-w-md">
        <SheetHeader className="border-b border-[#E2E8F0] p-6">
          <SheetTitle className="font-display text-xl text-[#0F172A]">Quote List</SheetTitle>
          <SheetDescription className="text-[#475569]">
            Selected models are ready for technical RFQ submission on the Contact page.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <p className="rounded-lg border border-dashed border-[#E2E8F0] p-6 text-sm text-[#475569]">
              Your quote list is empty. Add equipment models from the catalog or quick finder.
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {items.map((p) => (
                <li key={p.code} className="flex items-center gap-3 rounded-lg border border-[#E2E8F0] bg-white p-3">
                  {p.images[0] ? (
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-md border border-[#E2E8F0]">
                      <img src={p.images[0]} alt={p.name} width={56} height={56} className="h-full w-full object-cover" />
                    </div>
                  ) : null}
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs font-semibold text-[#005EB8]">{p.code}</p>
                    <p className="truncate text-sm font-medium text-[#0F172A]">{p.name}</p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => remove(p.code)} aria-label={`Remove ${p.code}`}>
                    <Trash2 className="size-4 text-[#475569]" />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-col gap-2 border-t border-[#E2E8F0] p-6">
          <Button asChild disabled={items.length === 0} className="bg-[#005EB8] text-white hover:bg-[#004a91]">
            <Link href="/contact#rfq" onClick={() => setOpen(false)}>
              Continue to Request Form
            </Link>
          </Button>
          {items.length > 0 && (
            <Button variant="outline" onClick={clear} className="border-[#E2E8F0] bg-white">
              Clear list
            </Button>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
