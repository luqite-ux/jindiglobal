import Link from 'next/link'
import { IMG, SITE } from '@/lib/data/site'

interface LogoProps {
  compact?: boolean
  inverted?: boolean
  logoUrl?: string | null
  companyName?: string
}

export function Logo({ compact = false, logoUrl, companyName }: LogoProps) {
  const brandSrc = logoUrl || IMG.logo
  return (
    <Link
      href="/"
      className="group inline-flex items-center focus:outline-none shrink-0"
      aria-label={`${companyName || SITE.companyEn} — Home`}
    >
      <img
        src={brandSrc}
        alt="Wuxi Jindi Environmental Technic logo"
        width={compact ? 148 : 168}
        height={compact ? 46 : 52}
        loading={compact ? 'eager' : 'lazy'}
        className={`${compact ? 'h-9 sm:h-10' : 'h-10 sm:h-11'} w-auto object-contain shrink-0 transition-transform duration-200 group-hover:scale-[1.02]`}
      />
    </Link>
  )
}
