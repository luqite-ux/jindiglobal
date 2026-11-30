import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2, ArrowRight, Mail, Phone } from 'lucide-react'
import { SITE } from '@/lib/data/site'
import { ThankYouTracker } from '@/components/shared/thank-you-tracker'

export const metadata: Metadata = {
  title: 'Inquiry Received | Wuxi Jindi Environmental Technic',
  description: 'Thank you for submitting your sludge dewatering and wastewater equipment inquiry.',
  robots: { index: false, follow: false },
}

export default function ThankYouPage() {
  return (
    <main className="min-h-[75vh] bg-white pt-32 pb-24 px-6 flex items-center justify-center">
      <ThankYouTracker />
      <div className="max-w-xl w-full rounded-2xl border border-[#E2E8F0] bg-white p-8 md:p-12 text-center space-y-6">
        <div className="mx-auto w-14 h-14 rounded-full bg-white border border-[#BAE6FD] flex items-center justify-center text-[#005EB8]">
          <CheckCircle2 className="w-7 h-7" strokeWidth={1.75} />
        </div>
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-[#005EB8]">
            Technical RFQ Confirmed
          </p>
          <h1 className="text-3xl font-medium tracking-tight text-[#0F172A]">
            Thank You for Your Inquiry
          </h1>
          <p className="text-sm leading-relaxed text-[#475569]">
            Our engineering and export desk has logged your project parameters and will prepare
            equipment sizing, CAD drawings, and motor power documentation for your review.
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 text-left space-y-2.5 text-sm">
          <div className="font-medium text-[#0F172A]">Direct Engineering Desk</div>
          <div className="flex items-center gap-2.5 text-[#475569]">
            <Mail className="w-4 h-4 text-[#005EB8]" />
            <a href={`mailto:${SITE.email}`} className="hover:text-[#005EB8]">
              {SITE.email}
            </a>
          </div>
          <div className="flex items-center gap-2.5 text-[#475569]">
            <Phone className="w-4 h-4 text-[#005EB8]" />
            <span>{SITE.phones.map((p) => p.display).join(' / ')}</span>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full bg-[#005EB8] px-6 py-3 text-sm font-medium text-white hover:bg-[#004A94] transition-colors"
          >
            Browse All 19 Equipment Models
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-6 py-3 text-sm font-medium text-[#0F172A] hover:border-[#005EB8] hover:text-[#005EB8] transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  )
}
