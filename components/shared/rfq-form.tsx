'use client'

import { useState, useCallback, FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { Send, CheckCircle2, AlertCircle } from 'lucide-react'
import { InquiryCaptchaField } from '@/components/inquiry-captcha-field'
import { trackConversionEvent } from '@/lib/analytics-events'

interface RfqFormProps {
  source?: string
  defaultProduct?: string
  defaultEquipment?: string
  captchaScope?: string
  compact?: boolean
}

export function RfqForm({
  source = 'website',
  defaultProduct = '',
  defaultEquipment = '',
  captchaScope = 'default-inquiry',
  compact = false,
}: RfqFormProps) {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [company, setCompany] = useState('')
  const [product, setProduct] = useState(defaultProduct || defaultEquipment)
  const [message, setMessage] = useState('')
  const [captchaToken, setCaptchaToken] = useState('')
  const [captchaAnswer, setCaptchaAnswer] = useState('')
  const [captchaReload, setCaptchaReload] = useState(0)
  const [started, setStarted] = useState(false)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [captchaError, setCaptchaError] = useState<string | null>(null)

  const handleFirstInput = useCallback(() => {
    if (!started) {
      setStarted(true)
      trackConversionEvent('form_start', { scope: captchaScope, source })
    }
  }, [started, captchaScope, source])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (status === 'submitting') return
    setErrorMsg('')
    setCaptchaError(null)
    trackConversionEvent('rfq_click', { scope: captchaScope, source, product })

    if (!captchaToken || captchaAnswer.trim().length < 4) {
      setCaptchaError('Please enter the 4-character verification code.')
      return
    }

    setStatus('submitting')
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          company: company.trim(),
          product: product.trim(),
          message: message.trim(),
          source,
          captchaScope,
          captchaToken,
          captchaAnswer: captchaAnswer.trim(),
        }),
      })
      const data = (await res.json()) as { ok?: boolean; error?: string; code?: string }
      if (!res.ok) {
        if (data.code === 'expired' || data.code === 'invalid' || data.code === 'missing') {
          setCaptchaError(data.error || 'Verification code mismatch. Please enter the new code.')
          setCaptchaReload((n) => n + 1)
        } else {
          setErrorMsg(data.error || 'Submission failed. Please check fields and try again.')
        }
        setStatus('error')
        trackConversionEvent('form_error', { scope: captchaScope, reason: data.error || 'http_error' })
        return
      }

      setStatus('success')
      trackConversionEvent('generate_lead', {
        scope: captchaScope,
        source,
        product: product || 'general',
      })
      router.push('/thank-you')
    } catch {
      setStatus('error')
      setErrorMsg('Network interruption. Please retry or email info@jindiglobal.com.')
      trackConversionEvent('form_error', { scope: captchaScope, reason: 'network' })
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {status === 'success' ? (
        <div className="rounded-xl border border-emerald-200 bg-white p-5 flex items-start gap-3 text-emerald-800">
          <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0" />
          <div className="text-sm">
            <p className="font-medium">Inquiry Received</p>
            <p className="text-[#475569] mt-0.5">Redirecting to confirmation page...</p>
          </div>
        </div>
      ) : null}

      {errorMsg ? (
        <div className="rounded-xl border border-red-200 bg-white p-4 flex items-start gap-2.5 text-sm text-red-700" role="alert">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      ) : null}

      <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
        <div>
          <label htmlFor={`rfq-name-${captchaScope}`} className="block text-sm font-medium text-[#0F172A] mb-1.5">
            Your Name <span className="text-red-600">*</span>
          </label>
          <input
            id={`rfq-name-${captchaScope}`}
            type="text"
            required
            value={name}
            onFocus={handleFirstInput}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="w-full px-3.5 py-2.5 border border-[#CBD5E1] rounded-lg bg-white text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#005EB8]"
          />
        </div>

        <div>
          <label htmlFor={`rfq-email-${captchaScope}`} className="block text-sm font-medium text-[#0F172A] mb-1.5">
            Business Email <span className="text-red-600">*</span>
          </label>
          <input
            id={`rfq-email-${captchaScope}`}
            type="email"
            required
            value={email}
            onFocus={handleFirstInput}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full px-3.5 py-2.5 border border-[#CBD5E1] rounded-lg bg-white text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#005EB8]"
          />
        </div>

        <div>
          <label htmlFor={`rfq-company-${captchaScope}`} className="block text-sm font-medium text-[#0F172A] mb-1.5">
            Company / Engineering Firm
          </label>
          <input
            id={`rfq-company-${captchaScope}`}
            type="text"
            value={company}
            onFocus={handleFirstInput}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Organization name"
            className="w-full px-3.5 py-2.5 border border-[#CBD5E1] rounded-lg bg-white text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#005EB8]"
          />
        </div>

        <div>
          <label htmlFor={`rfq-phone-${captchaScope}`} className="block text-sm font-medium text-[#0F172A] mb-1.5">
            Phone / WhatsApp
          </label>
          <input
            id={`rfq-phone-${captchaScope}`}
            type="tel"
            value={phone}
            onFocus={handleFirstInput}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 / +86 ..."
            className="w-full px-3.5 py-2.5 border border-[#CBD5E1] rounded-lg bg-white text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#005EB8]"
          />
        </div>
      </div>

      <div>
        <label htmlFor={`rfq-product-${captchaScope}`} className="block text-sm font-medium text-[#0F172A] mb-1.5">
          Target Equipment Model or Application
        </label>
        <input
          id={`rfq-product-${captchaScope}`}
          type="text"
          value={product}
          onFocus={handleFirstInput}
          onChange={(e) => setProduct(e.target.value)}
          placeholder="e.g. DNYA-2000, RDS Fine Drum Screen, BD Low-Temp Dryer"
          className="w-full px-3.5 py-2.5 border border-[#CBD5E1] rounded-lg bg-white text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#005EB8]"
        />
      </div>

      <div>
        <label htmlFor={`rfq-msg-${captchaScope}`} className="block text-sm font-medium text-[#0F172A] mb-1.5">
          Sludge Flow, Solids Concentration & Project Brief <span className="text-red-600">*</span>
        </label>
        <textarea
          id={`rfq-msg-${captchaScope}`}
          required
          rows={compact ? 3 : 4}
          value={message}
          onFocus={handleFirstInput}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Include feed flow (m³/h), dry solids (%), target cake moisture (%), or industry sector..."
          className="w-full px-3.5 py-2.5 border border-[#CBD5E1] rounded-lg bg-white text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#005EB8] resize-y"
        />
      </div>

      <InquiryCaptchaField
        scope={captchaScope}
        value={captchaAnswer}
        onValueChange={setCaptchaAnswer}
        onTokenChange={setCaptchaToken}
        reloadSignal={captchaReload}
        disabled={status === 'submitting'}
        error={captchaError}
      />

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#005EB8] px-7 py-3 text-sm font-medium text-white hover:bg-[#004A94] transition-colors cursor-pointer disabled:opacity-60"
      >
        <Send className="w-4 h-4" />
        <span>{status === 'submitting' ? 'Sending Technical Inquiry...' : 'Request Technical Proposal'}</span>
      </button>
    </form>
  )
}
