'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, ShoppingBag, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { NAV, localize } from '@/lib/data/site'
import type { Category } from '@/lib/catalog-adapter'
import { siteTypographyStyle } from '@/lib/site-content/typography'
import { Logo } from './logo'
import { useQuote } from '@/components/quote/quote-provider'

export function Header({
  categories,
  navValues,
  navStyles,
  logoUrl,
  companyName,
}: {
  categories: Category[]
  navValues?: Record<string, unknown>
  navStyles?: Record<string, unknown>
  logoUrl?: string | null
  companyName?: string
}) {
  const pathname = usePathname()
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false)
  const megaTriggerRef = useRef<HTMLButtonElement | null>(null)
  const megaContainerRef = useRef<HTMLDivElement | null>(null)
  const mobileTriggerRef = useRef<HTMLButtonElement | null>(null)
  const headerRef = useRef<HTMLElement | null>(null)
  const isOpenRef = useRef<boolean>(false)
  const openedByHoverRef = useRef<boolean>(false)
  const suppressedUntilRef = useRef<number>(0)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const { codes, setOpen } = useQuote()

  const cancelCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  const openMenu = (byHover: boolean) => {
    cancelCloseTimer()
    openedByHoverRef.current = byHover
    isOpenRef.current = true
    setMegaOpen(true)
  }

  const closeMenu = (suppressHover = false) => {
    cancelCloseTimer()
    openedByHoverRef.current = false
    isOpenRef.current = false
    setMegaOpen(false)
    if (suppressHover) {
      suppressedUntilRef.current = Date.now() + 1200
    }
  }

  const scheduleClose = (delay = 220) => {
    if (!openedByHoverRef.current) return
    cancelCloseTimer()
    closeTimerRef.current = setTimeout(() => {
      closeTimerRef.current = null
      closeMenu(false)
    }, delay)
  }

  useEffect(() => {
    return () => {
      cancelCloseTimer()
    }
  }, [])

  const ctaLabel =
    (typeof navValues?.cta_label === 'string' && navValues.cta_label.trim()) ||
    (navValues?.cta_label &&
    typeof navValues.cta_label === 'object' &&
    typeof (navValues.cta_label as Record<string, unknown>).en === 'string'
      ? ((navValues.cta_label as Record<string, unknown>).en as string).trim()
      : '') ||
    'Request Quote'

  const ctaStyle = siteTypographyStyle(navStyles, 'cta_label')

  useEffect(() => {
    closeMenu(false)
    setMobileOpen(false)
    setMobileProductsOpen(false)
  }, [pathname])

  useEffect(() => {
    if (typeof document === 'undefined') return
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  useEffect(() => {
    if (!megaOpen && !mobileOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (megaOpen) {
          closeMenu(false)
          megaTriggerRef.current?.focus()
        }
        if (mobileOpen) {
          setMobileOpen(false)
          setMobileProductsOpen(false)
          mobileTriggerRef.current?.focus()
        }
      }
    }
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null
      if (!target) return
      if (megaOpen && megaContainerRef.current && !megaContainerRef.current.contains(target)) {
        closeMenu(false)
      }
      if (mobileOpen && headerRef.current && !headerRef.current.contains(target)) {
        setMobileOpen(false)
        setMobileProductsOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [megaOpen, mobileOpen])

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-4 sm:px-6 lg:h-[72px] lg:px-10">
        <Logo compact logoUrl={logoUrl} companyName={companyName} />

        <nav aria-label="Main navigation" className="hidden h-full items-center gap-1 lg:flex">
          {NAV.map((item) => {
            const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
            if (item.mega) {
              return (
                <div
                  key={item.href}
                  ref={megaContainerRef}
                  className="relative flex h-full items-center"
                  onMouseEnter={() => {
                    cancelCloseTimer()
                    if (!isOpenRef.current && Date.now() >= suppressedUntilRef.current) {
                      openMenu(true)
                    }
                  }}
                  onMouseLeave={() => {
                    scheduleClose(220)
                  }}
                >
                  <button
                    ref={megaTriggerRef}
                    type="button"
                    aria-expanded={megaOpen}
                    aria-controls="products-mega-menu"
                    onClick={() => {
                      cancelCloseTimer()
                      suppressedUntilRef.current = 0
                      if (isOpenRef.current) {
                        if (openedByHoverRef.current) {
                          // Hover opened synchronously before click; pin open instead of toggling closed
                          openedByHoverRef.current = false
                          setMegaOpen(true)
                          return
                        }
                        closeMenu(false)
                      } else {
                        openMenu(false)
                      }
                    }}
                    className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                      active || megaOpen
                        ? 'text-[#005EB8]'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {localize(item.label)}
                    <ChevronDown className={`size-3.5 transition-transform duration-150 ${megaOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {megaOpen && (
                    <div
                      id="products-mega-menu"
                      role="region"
                      aria-label="Equipment categories"
                      onMouseEnter={cancelCloseTimer}
                      onMouseLeave={() => scheduleClose(220)}
                      className="fixed inset-x-0 top-[68px] z-50 mx-auto w-[min(92vw,960px)] pt-3"
                    >
                      <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-xl">
                        <div className="mb-3 flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
                          <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#64748B]">
                            Equipment Categories ({categories.length})
                          </span>
                          <Link
                            href="/products"
                            onClick={() => {
                              closeMenu(true)
                            }}
                            className="text-xs font-medium text-[#005EB8] hover:underline"
                          >
                            All 19 Equipment Series →
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-2.5">
                          {categories.map((cat) => (
                            <Link
                              key={cat.slug}
                              href={`/products?category=${cat.slug}`}
                              onClick={() => {
                                closeMenu(true)
                              }}
                              className="group rounded-lg border border-transparent p-3 transition-colors hover:border-[#E2E8F0] hover:bg-white"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-sm font-medium text-[#0F172A] group-hover:text-[#005EB8]">
                                  {cat.name}
                                </span>
                                <span className="font-mono text-[11px] text-[#64748B] shrink-0">
                                  Stage {cat.pathway}
                                </span>
                              </div>
                              <p className="mt-1 line-clamp-1 text-xs text-[#64748B]">{cat.tagline}</p>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active ? 'text-[#005EB8]' : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {localize(item.label)}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setOpen(true)}
            className="relative border-[#E2E8F0] bg-white text-[#0F172A] px-2.5 sm:px-3"
            aria-label="Open quote list"
          >
            <ShoppingBag className="size-4 text-[#005EB8]" />
            <span className="hidden md:inline text-xs font-medium">Quote List</span>
            {codes.length > 0 && (
              <span className="ml-1 grid size-5 place-items-center rounded-full bg-[#005EB8] font-mono text-[11px] font-semibold text-white">
                {codes.length}
              </span>
            )}
          </Button>

          <Link
            href="/contact#rfq"
            data-hq-field="navigation.cta_label"
            style={ctaStyle}
            className="hq-typography inline-flex h-8 sm:h-9 items-center justify-center rounded-full bg-[#005EB8] px-3 sm:px-4 text-[14px] font-medium text-white hover:bg-[#004A94] transition-colors whitespace-nowrap"
          >
            {ctaLabel}
          </Link>

          <button
            ref={mobileTriggerRef}
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="grid size-9 place-items-center rounded-md border border-[#E2E8F0] bg-white text-[#0F172A] lg:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-nav-drawer" className="border-t border-[#E2E8F0] bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV.map((item) => {
              const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
              if (item.mega) {
                return (
                  <div key={item.href} className="flex flex-col">
                    <button
                      type="button"
                      aria-expanded={mobileProductsOpen}
                      aria-controls="mobile-products-submenu"
                      onClick={() => setMobileProductsOpen((v) => !v)}
                      className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                        active || mobileProductsOpen
                          ? 'border border-[#005EB8] bg-white text-[#005EB8]'
                          : 'text-[#0F172A] hover:bg-white'
                      }`}
                    >
                      <span>{localize(item.label)}</span>
                      <ChevronDown className={`size-4 transition-transform ${mobileProductsOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileProductsOpen && (
                      <div id="mobile-products-submenu" className="mt-1 ml-3 flex flex-col gap-1 border-l border-[#E2E8F0] pl-3">
                        <Link
                          href="/products"
                          onClick={() => {
                            setMobileProductsOpen(false)
                            setMobileOpen(false)
                          }}
                          className="rounded-md px-2 py-1.5 text-xs font-semibold text-[#005EB8]"
                        >
                          All 19 Equipment Series
                        </Link>
                        {categories.map((cat) => (
                          <Link
                            key={cat.slug}
                            href={`/products?category=${cat.slug}`}
                            onClick={() => {
                              setMobileProductsOpen(false)
                              setMobileOpen(false)
                            }}
                            className="rounded-md px-2 py-1.5 text-xs text-[#475569] hover:text-[#005EB8]"
                          >
                            {cat.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setMobileProductsOpen(false)
                    setMobileOpen(false)
                  }}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active ? 'border border-[#005EB8] bg-white text-[#005EB8]' : 'text-[#0F172A] hover:bg-white'
                  }`}
                >
                  {localize(item.label)}
                </Link>
              )
            })}
          </nav>
        </div>
      )}
    </header>
  )
}
