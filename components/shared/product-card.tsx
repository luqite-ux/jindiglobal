import Link from 'next/link'
import type { Category, Product } from '@/lib/catalog-adapter'

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product
  category?: Category
  priority?: boolean
}) {
  const cover = product.images[0]

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white transition-all hover:border-[#005EB8] hover:shadow-md"
    >
      <div className="relative block aspect-[4/3] w-full overflow-hidden bg-white">
        {cover ? (
          <img
            src={cover}
            alt={product.name}
            width={800}
            height={600}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            className="h-full w-full object-contain p-1 transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : null}
        <span className="absolute top-3 left-3 rounded-md bg-white/95 px-2.5 py-1 font-mono text-xs font-semibold text-[#005EB8] shadow-xs">
          {product.code}
        </span>
      </div>

      <div className="flex flex-1 items-center p-5">
        <h3 className="font-display text-lg font-medium leading-snug tracking-tight text-[#0F172A] group-hover:text-[#005EB8] transition-colors line-clamp-2">
          {product.name}
        </h3>
      </div>
    </Link>
  )
}
