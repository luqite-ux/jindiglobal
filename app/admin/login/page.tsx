import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Admin Sign In | Wuxi Jindi Environmental Technic',
  robots: { index: false, follow: false },
}

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; reason?: string }>
}) {
  const params = await searchParams
  const hasError = params.error === 'invalid' || params.error === '1'
  const unauthorized = params.reason === 'unauthorized'

  return (
    <main className="min-h-screen bg-white text-[#0F172A] flex items-center justify-center px-6 py-20">
      <div className="w-full max-w-md border border-[#E2E8F0] rounded-2xl p-8 bg-white shadow-sm space-y-6">
        <div className="space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-widest text-[#005EB8]">
            Wuxi Jindi Environmental Technic
          </p>
          <h1 className="text-2xl font-medium tracking-tight text-[#0F172A]">
            Management Center Sign In
          </h1>
          <p className="text-sm text-[#64748B]">
            Sign in with your assigned administrator email and password.
          </p>
        </div>

        {hasError ? (
          <div className="rounded-lg border border-red-200 bg-white px-4 py-3 text-sm text-red-700" role="alert">
            Invalid email or password, or account does not belong to this storefront.
          </div>
        ) : null}

        {unauthorized ? (
          <div className="rounded-lg border border-amber-200 bg-white px-4 py-3 text-sm text-amber-800" role="status">
            Please sign in to access the management center.
          </div>
        ) : null}

        <form action="/api/auth/login" method="post" className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="email" className="block text-sm font-medium text-[#0F172A]">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="info@jindiglobal.com"
              className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#005EB8]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="block text-sm font-medium text-[#0F172A]">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#005EB8]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#005EB8] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#004A94] transition-colors cursor-pointer"
          >
            Sign In
          </button>
        </form>

        <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B]">
          <Link href="/" className="hover:text-[#005EB8] transition-colors">
            Return to Storefront
          </Link>
          <span>HTTPS Protected</span>
        </div>
      </div>
    </main>
  )
}
