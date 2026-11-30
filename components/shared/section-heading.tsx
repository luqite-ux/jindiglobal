import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function SectionHeading({
  eyebrow,
  title,
  body,
  description,
  action,
  as: Tag = 'h2',
  className,
  id,
}: {
  eyebrow?: string
  title: string
  body?: string
  description?: string
  action?: ReactNode
  as?: 'h1' | 'h2'
  className?: string
  id?: string
}) {
  const copy = description ?? body
  return (
    <div className={cn('flex flex-col justify-between gap-4 md:flex-row md:items-end', className)}>
      <div className="max-w-3xl">
        {eyebrow && (
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#005EB8]">
            {eyebrow}
          </p>
        )}
        <Tag id={id} className="mt-2 font-display text-balance text-3xl font-medium tracking-tight leading-tight text-[#0F172A] md:text-4xl">
          {title}
        </Tag>
        {copy && <p className="mt-4 text-pretty text-base leading-relaxed text-[#475569] md:text-lg">{copy}</p>}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}

export function PageHeader({ eyebrow, title, body, description }: { eyebrow: string; title: string; body?: string; description?: string }) {
  return (
    <div className="border-b border-[#E2E8F0] bg-white">
      <div className="container-x py-14 md:py-20">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} body={description ?? body} />
      </div>
    </div>
  )
}
