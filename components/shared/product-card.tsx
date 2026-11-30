import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { AddToQuoteButton } from '@/components/quote/add-to-quote'
import { formatCapacity, formatPower, type Category, type Product } from '@/lib/catalog-adapter'

export function ProductCard({
  product,
  category,
  priority = false,
}: {
  product: Product
  category?: Category
  priority?: boolean
}) {
  const cover = product.images[0]

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white transition-colors hover:border-[#005EB8]">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-white"
      >
        {cover ? (
          <img
            src={cover}
            alt={product.name}
            width={800}
            height={600}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : null}
        <span className="absolute top-3 left-3 rounded-md bg-white/95 px-2.5 py-1 font-mono text-xs font-semibold text-[#005EB8] shadow-xs">
          {product.code}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
          <span className="truncate">{category?.name ?? product.category ?? product.stage}</span>
          <span className="shrink-0 font-mono">{product.stage}</span>
        </div>

        <h3 className="mt-2 min-h-[3.25rem] font-display text-lg font-medium leading-snug tracking-tight text-[#0F172A]">
          <Link href={`/products/${product.slug}`} className="line-clamp-2 hover:text-[#005EB8] transition-colors">
            {product.name}
          </Link>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#475569]">
          {product.tagline}
        </p>

        <dl className="mt-auto grid grid-cols-2 gap-3 border-t border-[#E2E8F0] pt-4 text-xs">
          <div>
            <dt className="font-mono text-[#64748B]">Capacity</dt>
            <dd className="mt-0.5 font-medium text-[#0F172A]">{formatCapacity(product)}</dd>
          </div>
          <div>
            <dt className="font-mono text-[#64748B]">Drive Power</dt>
            <dd className="mt-0.5 font-medium text-[#0F172A]">{formatPower(product)}</dd>
          </div>
        </dl>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E2E8F0] pt-4">
          <AddToQuoteButton code={product.code} variant="outline" size="sm" />
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-1 text-sm font-medium text-[#005EB8] hover:underline"
          >
            Specs
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </article>
  )
}
