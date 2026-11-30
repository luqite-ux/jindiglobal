'use client'

import { useCallback, useEffect, useState } from 'react'

export interface InquiryCaptchaFieldProps {
  scope: string
  value: string
  onValueChange: (value: string) => void
  onTokenChange: (token: string) => void
  reloadSignal?: number
  disabled?: boolean
  error?: string | null
  label?: string
  placeholder?: string
  refreshLabel?: string
  inputClassName?: string
}

export function InquiryCaptchaField({
  scope,
  value,
  onValueChange,
  onTokenChange,
  reloadSignal = 0,
  disabled = false,
  error = null,
  label = 'Verification Code',
  placeholder = '4-character code',
  refreshLabel = 'Refresh',
  inputClassName = '',
}: InquiryCaptchaFieldProps) {
  const [svg, setSvg] = useState('')
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)

  const loadChallenge = useCallback(async () => {
    setLoading(true)
    setLoadError(null)
    onTokenChange('')
    try {
      const response = await fetch(`/api/captcha?scope=${encodeURIComponent(scope)}&_=${Date.now()}`, {
        cache: 'no-store',
      })
      const data = await response.json()
      if (!response.ok || !data?.svg || !data?.token) {
        throw new Error(data?.error || 'Unable to load verification code')
      }
      setSvg(data.svg)
      onTokenChange(data.token)
      onValueChange('')
    } catch (err) {
      setSvg('')
      setLoadError(err instanceof Error ? err.message : 'Verification code failed to load')
    } finally {
      setLoading(false)
    }
  }, [onTokenChange, onValueChange, scope])

  useEffect(() => {
    void loadChallenge()
  }, [loadChallenge, reloadSignal])

  return (
    <div className="space-y-1.5">
      <label htmlFor={`captcha-${scope}`} className="block text-sm font-medium text-[#0F172A]">
        {label} <span className="text-red-600">*</span>
      </label>
      <div className="flex flex-wrap items-center gap-2.5">
        <input
          id={`captcha-${scope}`}
          type="text"
          inputMode="text"
          autoComplete="off"
          maxLength={4}
          required
          disabled={disabled}
          value={value}
          onChange={(e) => onValueChange(e.target.value.toUpperCase())}
          placeholder={placeholder}
          className={
            inputClassName ||
            'w-36 px-3.5 py-2.5 border border-[#CBD5E1] rounded-lg bg-white text-[#0F172A] font-mono text-sm uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-[#005EB8]'
          }
        />
        <div
          className="h-12 w-[148px] rounded-md border border-[#E2E8F0] bg-white overflow-hidden flex items-center justify-center shrink-0"
          dangerouslySetInnerHTML={svg ? { __html: svg } : undefined}
        >
          {!svg ? (
            <span className="text-xs text-[#64748B] px-2 text-center">
              {loading ? 'Loading...' : loadError || 'Unavailable'}
            </span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => void loadChallenge()}
          disabled={disabled || loading}
          className="px-3 py-2 text-xs font-medium rounded-lg border border-[#CBD5E1] bg-white text-[#334155] hover:border-[#005EB8] hover:text-[#005EB8] transition-colors disabled:opacity-50"
        >
          {refreshLabel}
        </button>
      </div>
      {(error || loadError) ? (
        <p className="text-xs text-red-600" role="alert">
          {error || loadError}
        </p>
      ) : null}
    </div>
  )
}
