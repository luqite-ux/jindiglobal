import Link from 'next/link'
import { IMG, NAV, SITE, localize } from '@/lib/data/site'
import type { Category } from '@/lib/catalog-adapter'
import type { SiteSettingsData } from '@/lib/site-settings-db'

export function Footer({
  categories,
  settings,
}: {
  categories: Category[]
  settings: SiteSettingsData
}) {
  const year = new Date().getFullYear()
  const legalName = settings.legalNameEn || SITE.legalName
  const email = settings.contactEmail || SITE.email
  const address = settings.contactAddressEn || SITE.address
  const phone = settings.contactPhone || SITE.phones[0].display

  return (
    <footer className="border-t border-[#E2E8F0] bg-white text-[#0F172A]">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 focus:outline-none"
              aria-label={`${legalName} home`}
            >
              <img
                src={IMG.mark}
                alt="Wuxi Jindi Environmental logo mark"
                width={42}
                height={42}
                loading="lazy"
                className="object-contain shrink-0"
              />
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-semibold tracking-tight text-[#0F172A]">
                  {SITE.brand}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] mt-1">
                  {legalName}
                </span>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-[#475569]">
              {settings.siteDescription || SITE.description}
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#005EB8]">
              Equipment Lines
            </p>
            <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
              <ul className="space-y-2">
                {categories.slice(0, Math.ceil(categories.length / 2)).map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/products/category/${cat.slug}`}
                      className="block text-sm leading-snug text-[#475569] hover:text-[#005EB8] transition-colors"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2">
                {categories.slice(Math.ceil(categories.length / 2)).map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/products/category/${cat.slug}`}
                      className="block text-sm leading-snug text-[#475569] hover:text-[#005EB8] transition-colors"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#005EB8]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#475569] hover:text-[#005EB8] transition-colors"
                  >
                    {localize(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3 text-sm text-[#475569]">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#005EB8]">
              Factory Desk
            </p>
            <p className="leading-relaxed">{address}</p>
            <p>
              <a href={`mailto:${email}`} className="font-medium text-[#005EB8] hover:underline">
                {email}
              </a>
            </p>
            <p className="font-mono text-xs text-[#0F172A]">{phone}</p>
            <p className="font-mono text-xs text-[#64748B]">+86 150 0618 7827</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#E2E8F0] pt-6 text-xs text-[#64748B] sm:flex-row sm:items-center">
          <p>© {year} {legalName} All rights reserved.</p>
          <p>ISO 9001 · ISO 14001 · ISO 45001 · CNAS L1598 Verified</p>
        </div>
      </div>
    </footer>
  )
}
