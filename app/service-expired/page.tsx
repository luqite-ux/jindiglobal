import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Service Notice | Wuxi Jindi Environmental Technic',
  robots: { index: false, follow: false },
}

export default function ServiceExpiredPage() {
  return (
    <main className="min-h-screen bg-white text-[#0F172A] flex items-center justify-center px-6 py-24">
      <div className="max-w-lg w-full border border-[#E2E8F0] rounded-2xl p-8 md:p-10 bg-white space-y-5">
        <p className="font-mono text-xs uppercase tracking-widest text-[#005EB8]">
          Website Status
        </p>
        <h1 className="text-2xl font-medium tracking-tight text-[#0F172A]">
          Service Temporarily Unavailable
        </h1>
        <p className="text-sm leading-relaxed text-[#475569]">
          This storefront is currently paused pending service renewal. Site administrators may sign
          in to inspect account status or contact technical support.
        </p>
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <Link
            href="/admin/login"
            className="inline-flex items-center justify-center rounded-lg bg-[#005EB8] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#004A94] transition-colors"
          >
            Administrator Login
          </Link>
        </div>
      </div>
    </main>
  )
}
