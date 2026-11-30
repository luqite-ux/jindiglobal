'use client'

import { Check, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useQuote } from './quote-provider'

export function AddToQuote({
  code,
  className,
  size = 'sm',
  variant,
}: {
  code: string
  className?: string
  size?: 'sm' | 'lg' | 'default'
  variant?: 'default' | 'outline'
}) {
  const { has, toggle } = useQuote()
  const added = has(code)
  const effectiveVariant = added ? 'outline' : variant ?? 'default'

  return (
    <Button
      type="button"
      size={size}
      variant={effectiveVariant}
      onClick={() => toggle(code)}
      aria-pressed={added}
      className={cn(
        'whitespace-nowrap',
        added
          ? 'border-[#005EB8] bg-white text-[#005EB8]'
          : effectiveVariant === 'outline'
            ? 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#005EB8] hover:text-[#005EB8]'
            : 'bg-[#005EB8] text-white hover:bg-[#004a91]',
        className,
      )}
    >
      {added ? <Check className="size-4" /> : <Plus className="size-4" />}
      {added ? 'In Quote List' : 'Add to Quote'}
    </Button>
  )
}

export const AddToQuoteButton = AddToQuote
