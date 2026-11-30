import Link from 'next/link'
import { IMG, SITE } from '@/lib/data/site'

interface LogoProps {
  compact?: boolean
  inverted?: boolean
  logoUrl?: string | null
  companyName?: string
}

export function Logo({ compact = false, logoUrl, companyName }: LogoProps) {
  const brandSrc = IMG.mark
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 focus:outline-none shrink-0"
      aria-label={`${companyName || SITE.companyEn} — Home`}
    >
      <img
        src={brandSrc}
        alt="Wuxi Jindi Environmental Technic logo"
        width={compact ? 34 : 38}
        height={compact ? 34 : 38}
        loading={compact ? 'eager' : 'lazy'}
        className="object-contain shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
      />
      <div className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-tight text-[#0F172A]">
          {compact ? (
            <>
              <span className="sm:hidden">JINDI</span>
              <span className="hidden sm:inline">JINDI ENVIRONMENTAL</span>
            </>
          ) : (
            'JINDI ENVIRONMENTAL'
          )}
        </span>
        {!compact ? (
          <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#475569] mt-0.5">
            {logoUrl ? 'Wuxi Jindi Technic' : 'Since 1995 · Wuxi'}
          </span>
        ) : null}
      </div>
    </Link>
  )
}
