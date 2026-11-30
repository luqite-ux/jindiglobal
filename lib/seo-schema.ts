export const SITE_URL = 'https://jindiglobal.com'
export const BRAND_NAME = 'Wuxi Jindi Environmental Technic Co., Ltd.'

export interface OrganizationSchemaInput {
  name?: string
  url?: string
  logo?: string
  email?: string
  telephone?: string
  address?: string
  sameAs?: string[]
}

export function buildOrganizationSchema(input: OrganizationSchemaInput = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: input.name || BRAND_NAME,
    url: input.url || SITE_URL,
    ...(input.logo ? { logo: input.logo } : {}),
    ...(input.email || input.telephone
      ? {
          contactPoint: [
            {
              '@type': 'ContactPoint',
              contactType: 'sales',
              ...(input.email ? { email: input.email } : {}),
              ...(input.telephone ? { telephone: input.telephone } : {}),
            },
          ],
        }
      : {}),
    ...(input.address
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: input.address,
            addressLocality: 'Wuxi',
            addressRegion: 'Jiangsu',
            addressCountry: 'CN',
          },
        }
      : {}),
    ...(input.sameAs?.length ? { sameAs: input.sameAs } : {}),
  }
}

export function buildWebSiteSchema(url = SITE_URL, name = BRAND_NAME) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name,
    url,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${url}/products?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  }
}

export function buildBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function buildProductSchema(input: {
  name: string
  description: string
  url: string
  image?: string
  sku?: string
  category?: string
  brand?: string
  specs?: Record<string, string>
}) {
  const specProps = Object.entries(input.specs ?? {})
    .filter(([k, v]) => k.trim() && String(v).trim())
    .slice(0, 20)
    .map(([name, value]) => ({
      '@type': 'PropertyValue',
      name,
      value: String(value),
    }))
  const additionalProperty =
    specProps.length > 0
      ? specProps
      : [
          {
            '@type': 'PropertyValue',
            name: 'Model',
            value: input.sku || input.name,
          },
          {
            '@type': 'PropertyValue',
            name: 'Construction Material',
            value: 'SS304 / SS316L Stainless Steel',
          },
        ]
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: input.name,
    description: input.description,
    url: input.url,
    ...(input.image ? { image: [input.image] } : {}),
    ...(input.sku ? { sku: input.sku, mpn: input.sku } : {}),
    ...(input.category ? { category: input.category } : {}),
    brand: {
      '@type': 'Brand',
      name: input.brand || 'Jindi Environmental',
    },
    additionalProperty,
  }
}

export function buildArticleSchema(input: {
  headline: string
  description: string
  url: string
  image?: string
  datePublished?: string
  dateModified?: string
  authorName?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    url: input.url,
    ...(input.image ? { image: [input.image] } : {}),
    ...(input.datePublished ? { datePublished: input.datePublished } : {}),
    ...(input.dateModified ? { dateModified: input.dateModified } : {}),
    author: {
      '@type': 'Organization',
      name: input.authorName || BRAND_NAME,
    },
    publisher: {
      '@type': 'Organization',
      name: BRAND_NAME,
    },
  }
}

export function buildFaqSchema(items: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}
