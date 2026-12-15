/** @type {import('next').NextConfig} */
const adminUrl = (process.env.NEXT_PUBLIC_ADMIN_URL || 'https://admin.globle-trade.com')
  .trim()
  .replace(/[\r\n]/g, '')
  .replace(/\/+$/, '')

const nextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: '*.r2.dev' },
      { protocol: 'https', hostname: 'pub-c7a22068052144a5805830c30d280128.r2.dev' },
    ],
  },
  async redirects() {
    return [
      { source: '/cases', destination: '/references', permanent: true },
      { source: '/quality', destination: '/about', permanent: true },
    ]
  },
  async rewrites() {
    if (!adminUrl) return []
    return {
      afterFiles: [
        { source: '/admin', destination: `${adminUrl}/admin` },
        { source: '/admin/:path*', destination: `${adminUrl}/admin/:path*` },
        { source: '/api/admin/:path*', destination: `${adminUrl}/api/admin/:path*` },
      ],
    }
  },
}

export default nextConfig
