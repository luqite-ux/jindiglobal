import Link from 'next/link'
import { IMG, SITE } from '@/lib/data/site'
import type { Category } from '@/lib/catalog-adapter'
import type { SiteSettingsData } from '@/lib/site-settings-db'

function SocialIcon({ kind }: { kind: 'facebook' | 'instagram' | 'tiktok' | 'linkedin' | 'youtube' | 'x' }) {
  if (kind === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
        <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V22h3.3z" />
      </svg>
    )
  }
  if (kind === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-[1.8]" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
      </svg>
    )
  }
  if (kind === 'tiktok') {
    return (
      <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    )
  }
  if (kind === 'youtube') {
    return (
      <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
        <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14C24 15.92 24 12 24 12s0-3.92-.5-5.8zM9.6 15.6V8.4l6.24 3.6-6.24 3.6z" />
      </svg>
    )
  }
  if (kind === 'x') {
    return (
      <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5h3.38V8.5zM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92zM20.44 13.02c0-3.09-1.65-4.53-3.85-4.53-1.77 0-2.57.97-3.01 1.66V8.5h-3.37c.04.95 0 11 0 11h3.37v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.34 1.87-1.34 1.32 0 1.85 1.01 1.85 2.49V19.5h3.37v-6.48z" />
    </svg>
  )
}

export function Footer({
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
  const logoSrc = settings.logoUrl || IMG.logo

  const socialItems: { key: 'facebook' | 'instagram' | 'tiktok' | 'linkedin' | 'youtube' | 'x'; label: string; href: string }[] = [
    { key: 'facebook', label: 'Facebook', href: SITE.social.facebook },
    { key: 'instagram', label: 'Instagram', href: SITE.social.instagram },
    { key: 'tiktok', label: 'TikTok', href: SITE.social.tiktok },
    { key: 'linkedin', label: 'LinkedIn', href: SITE.social.linkedin },
    { key: 'youtube', label: 'YouTube', href: SITE.social.youtube },
    { key: 'x', label: 'X', href: SITE.social.x },
  ]

  return (
    <footer className="border-t border-[#E2E8F0] bg-white text-[#0F172A]">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-14">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Brand Logo + Slogan */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center focus:outline-none"
              aria-label={`${legalName} home`}
            >
              <img
                src={logoSrc}
                alt="Wuxi Jindi Environmental Technic logo"
                width={180}
                height={56}
                loading="lazy"
                className="h-11 w-auto object-contain shrink-0"
              />
            </Link>

            <p
              style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
              className="text-sm sm:text-[15px] font-bold tracking-[0.06em] text-[#005EB8]"
            >
              {SITE.tagline}
            </p>
          </div>

          {/* Social Media Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#005EB8]">
              Follow Us
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {socialItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Wuxi Jindi on ${item.label}`}
                  title={item.label}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#0F172A] transition-colors hover:border-[#005EB8] hover:bg-[#005EB8] hover:text-white"
                >
                  <SocialIcon kind={item.key} />
                </a>
              ))}
            </div>
          </div>

          {/* Contact Information (without FACTORY DESK heading) */}
          <div className="md:col-span-4 space-y-2.5 text-sm text-[#475569]">
            <p className="leading-relaxed text-[#0F172A]">{address}</p>
            <p>
              <a href={`mailto:${email}`} className="font-medium text-[#005EB8] hover:underline">
                {email}
              </a>
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-[#0F172A]">
              <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="hover:text-[#005EB8]">
                {phone}
              </a>
              <a href="tel:+8615006187827" className="text-[#475569] hover:text-[#005EB8]">
                +86 150 0618 7827
              </a>
              <a href="tel:+8651082023435" className="text-[#475569] hover:text-[#005EB8]">
                +86 510 82023435
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#E2E8F0] pt-6 text-xs text-[#64748B] sm:flex-row sm:items-center">
          <p>© {year} {legalName} All rights reserved.</p>
          <p>ISO 9001 · ISO 14001 · ISO 45001 · CNAS L1598 Verified</p>
        </div>
      </div>
    </footer>
  )
}
