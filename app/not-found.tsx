import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="bg-white">
      <div className="container-x section-y max-w-2xl">
        <p className="eyebrow">404</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#0F172A] md:text-4xl">Page not found</h1>
        <p className="mt-4 text-base leading-relaxed text-[#475569]">
          The requested page or equipment link is unavailable. Browse our process categories or send an inquiry to our Wuxi engineering team.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="inline-flex h-11 items-center rounded-md bg-[#005EB8] px-5 text-sm font-semibold text-white hover:bg-[#004a91]">
            Return Home
          </Link>
          <Link href="/products" className="inline-flex h-11 items-center rounded-md border border-[#E2E8F0] bg-white px-5 text-sm font-semibold text-[#0F172A] hover:border-[#005EB8] hover:text-[#005EB8]">
            Browse Equipment
          </Link>
        </div>
      </div>
    </section>
  )
}
