# Content Maintenance Scope — Wuxi Jindi Environmental Technic Co., Ltd.

- **Tenant ID**: Verified in `.codex-delivery/supabase-seed-receipt.json`
- **Primary Domain**: `jindiglobal.com`
- **Adapter Baseline**: Unified Fixed-Layout Site Content Protocol (`v1`) + Structured Product, Category, Article, Inquiry, and Site Settings Maintenance.

## 1. Unified Daily Editing Entry Points

| Content Domain | Authority Source | Admin Center Menu | Storefront Routes & DOM / Render Placement | Legacy Card Status |
|---|---|---|---|---|
| **Fixed Homepage Content (`home`)** | `site_content` published snapshot (`v1`) | Site Content (`网站内容`) | `/` (`[data-hq-content-version]` wrapper, `hero`, `navigation`, `heritage`, `faq`, `seo`) | Fixed modules managed solely via `site-content` (no duplicate `content_entries` cards) |
| **Equipment Categories (8 series)** | `product_categories` (`tenant_id`) | Products -> Categories | `/`, `/products`, MegaMenu Header, Footer | Structured DB table |
| **Equipment Catalog (19 models)** | `products` (`tenant_id`, `extra_data.images`, `seo_title_i18n`, `seo_description_i18n`) | Products -> Product Catalog & Drafts | `/`, `/products`, `/products/[slug]`, `QuoteDrawer` | Structured DB table |
| **Technical Insights / News (4 articles)** | `articles` (`tenant_id`, `sort_order ASC, published_at DESC NULLS LAST, id ASC`) | Articles / News | `/`, `/news`, `/news/[slug]` | Structured DB table |
| **Global Brand, Contact & SEO Settings** | `tenants` (`tenant_id`) | Site Settings | Root Layout (`generateMetadata`, Organization/WebSite JSON-LD, Footer) | Structured DB table |
| **Customer Inquiries & RFQ** | `inquiries` (CAPTCHA protected per `captchaScope`) | Inquiries | `/`, `/products/[slug]`, `/contact` | Server CAPTCHA atomic verify before write |

## 2. Typography Controls Mapping (All 5 Standard Groups Covered)

- **`banner`** -> `home.hero.eyebrow`: `site-sans` (500), Desktop `14px`, Mobile `13px`, component `components/home/hero-carousel.tsx`
- **`heading`** -> `home.hero.title` (`<h1>`): `site-sans` (500), Desktop `52px`, Mobile `34px`, component `components/home/hero-carousel.tsx`
- **`subtitle`** -> `home.hero.subtitle`: `site-sans` (400), Desktop `18px`, Mobile `16px`, component `components/home/hero-carousel.tsx`
- **`body`** -> `home.heritage.body`: `site-sans` (400), Desktop `16px`, Mobile `15px`, component `components/home/sections.tsx` (`HeritageSection`)
- **`navigation`** -> `home.navigation.cta_label`: `site-sans` (500), Desktop `14px`, Mobile `14px`, component `components/site/header.tsx`

## 3. Declared Capabilities & Verification Scope

- `preview`: Short-lived 5-minute `HttpOnly` preview session (`POST /api/site-content/preview`, `POST /api/site-content/exit-preview`, `protectPreviewResponse` middleware headers, analytics suppression).
- `product_seo`: `products.extra_data.seo_title_i18n` and `seo_description_i18n` consumed in `app/products/[slug]/page.tsx` `generateMetadata`.
- `article_order`: `articles` sorted deterministically by `sort_order ASC, published_at DESC NULLS LAST, id ASC`.
- `redirects`: Missing product/article slugs invoke `loadEntryRedirect(adapterConfig(), kind, slug)` -> Next.js `permanentRedirect`.
