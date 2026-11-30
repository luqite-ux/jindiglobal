import type { Metadata } from 'next'
import Script from 'next/script'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Header } from '@/components/site/header'
import { Footer } from '@/components/site/footer'
import { QuoteProvider } from '@/components/quote/quote-provider'
import { QuoteDrawer } from '@/components/quote/quote-drawer'
import { AnalyticsListener } from '@/components/shared/analytics-listener'
import { IMG, SITE } from '@/lib/data/site'
import { adaptCategory, adaptProduct } from '@/lib/catalog-adapter'
import { fetchCategories, fetchProducts } from '@/lib/products-db'
import { fetchSiteSettings } from '@/lib/site-settings-db'
import { isPreviewMode, safeGetSiteContent } from '@/lib/site-content/site-content'
import { buildOrganizationSchema, buildWebSiteSchema, SITE_URL } from '@/lib/seo-schema'
import './globals.css'

export const dynamic = 'force-dynamic'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export async function generateMetadata(): Promise<Metadata> {
  const settings = await fetchSiteSettings('en')
  const favicon = settings.faviconUrl || IMG.mark
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${settings.seoTitle || SITE.legalName}`,
      template: `%s | Wuxi Jindi Environmental`,
    },
    description: settings.seoDescription || SITE.description,
    keywords: [
      'sludge dewatering equipment',
      'belt filter press',
      'belt filter press with thickener',
      'fine drum screen',
      'clarifier sludge scraper',
      'lamella clarifier',
      'low-temperature sludge dryer',
      'Wuxi Jindi Environmental Technic',
    ],
    robots: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    icons: {
      icon: [{ url: favicon, type: 'image/png' }],
      shortcut: [favicon],
      apple: [favicon],
    },
    openGraph: {
      type: 'website',
      siteName: settings.legalNameEn || SITE.legalName,
      locale: 'en_US',
      url: SITE_URL,
      images: [{ url: IMG.banner1, width: 1920, height: 800, alt: settings.legalNameEn }],
    },
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [preview, snapshot, dbCats, dbProducts, settings] = await Promise.all([
    isPreviewMode(),
    safeGetSiteContent('en'),
    fetchCategories('en'),
    fetchProducts('en'),
    fetchSiteSettings('en'),
  ])

  const categories = dbCats.map(adaptCategory)
  const products = dbProducts.map(adaptProduct)
  const quoteCatalog = products.map((p) => ({
    code: p.code,
    slug: p.slug,
    name: p.name,
    images: p.images,
  }))

  const homePage = snapshot?.pages.find((p) => p.path === '/')
  const navMod = homePage?.modules.find((m) => m.key === 'navigation' || m.type === 'navigation')

  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim() || ''
  const adminUrl = (process.env.NEXT_PUBLIC_ADMIN_URL?.trim() || 'https://admin.globle-trade.com').replace(/\/+$/, '')

  const orgSchema = buildOrganizationSchema({
    name: settings.legalNameEn || SITE.legalName,
    url: SITE_URL,
    logo: settings.logoUrl || IMG.logo,
    email: settings.contactEmail,
    telephone: settings.contactPhone,
    address: settings.contactAddressEn,
  })
  const websiteSchema = buildWebSiteSchema(SITE_URL, settings.legalNameEn || SITE.legalName)

  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-white font-sans text-[#0F172A] antialiased selection:bg-[#005EB8] selection:text-white">
        {preview ? (
          <div className="sticky top-0 z-[60] flex flex-wrap items-center justify-between gap-3 border-b border-amber-300 bg-white px-4 py-2 text-xs text-[#0F172A] shadow-xs">
            <span className="font-medium text-[#005EB8]">
              Draft Preview Mode Active — Changes shown here are unpublished.
            </span>
            <form method="post" action="/api/site-content/exit-preview">
              <button
                type="submit"
                className="rounded-md bg-[#005EB8] px-3 py-1 text-xs font-medium text-white hover:bg-[#004A94] cursor-pointer"
              >
                Exit Preview
              </button>
            </form>
          </div>
        ) : null}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />

        <QuoteProvider catalog={quoteCatalog}>
          <Header
            categories={categories}
            navValues={navMod?.values}
            navStyles={navMod?.styles}
            logoUrl={settings.logoUrl}
            companyName={settings.legalNameEn}
          />
          <main id="main">{children}</main>
          <Footer categories={categories} settings={settings} />
          <QuoteDrawer />
        </QuoteProvider>

        {!preview ? <AnalyticsListener /> : null}
        {!preview && tenantId ? (
          <Script
            id="hq-analytics-loader"
            src={`${adminUrl}/api/public/analytics.js?tenantId=${encodeURIComponent(tenantId)}`}
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  )
}
