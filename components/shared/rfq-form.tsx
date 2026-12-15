'use client'

import { useState, useCallback, useRef, FormEvent, ChangeEvent } from 'react'
import { useRouter } from 'next/navigation'
import { Send, CheckCircle2, AlertCircle, Upload, Paperclip, X, Loader2 } from 'lucide-react'
import { InquiryCaptchaField } from '@/components/inquiry-captcha-field'
import { trackConversionEvent } from '@/lib/analytics-events'

interface RfqFormProps {
  source?: string
  defaultProduct?: string
  defaultEquipment?: string
  captchaScope?: string
  compact?: boolean
}

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024
const ACCEPTED_TYPES = '.pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.dwg,.zip'

export function RfqForm({
  source = 'website',
  defaultProduct = '',
  defaultEquipment = '',
  captchaScope = 'default-inquiry',
  compact = false,
}: RfqFormProps) {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [company, setCompany] = useState('')
  const [product, setProduct] = useState(defaultProduct || defaultEquipment)
  const [message, setMessage] = useState('')
  const [attachmentUrl, setAttachmentUrl] = useState('')
  const [attachmentName, setAttachmentName] = useState('')
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')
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

  async function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadError('')

    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadError('File exceeds the 10 MB maximum size limit.')
      if (fileInputRef.current) fileInputRef.current.value = ''
      return
    }

    setUploading(true)
    try {
      const fd = new FormData()
      fd.append('file', file)
      const res = await fetch('/api/inquiries/upload', {
        method: 'POST',
        body: fd,
      })
      const data = (await res.json()) as { ok?: boolean; url?: string; fileName?: string; error?: string }
      if (!res.ok || !data.url) {
        setUploadError(data.error || 'Upload failed. Please try again.')
        if (fileInputRef.current) fileInputRef.current.value = ''
        return
      }
      setAttachmentUrl(data.url)
      setAttachmentName(data.fileName || file.name)
    } catch {
      setUploadError('Network error while uploading file. Please try again.')
      if (fileInputRef.current) fileInputRef.current.value = ''
    } finally {
      setUploading(false)
    }
  }

  function clearAttachment() {
    setAttachmentUrl('')
    setAttachmentName('')
    setUploadError('')
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (status === 'submitting' || uploading) return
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
          attachmentUrl: attachmentUrl || undefined,
          attachmentName: attachmentName || undefined,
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
            Company
          </label>
          <input
            id={`rfq-company-${captchaScope}`}
            type="text"
            value={company}
            onFocus={handleFirstInput}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company name"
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
          Interested Equipment
        </label>
        <input
          id={`rfq-product-${captchaScope}`}
          type="text"
          value={product}
          onFocus={handleFirstInput}
          onChange={(e) => setProduct(e.target.value)}
          placeholder="e.g. DNY, RDS Fine Drum Screen, BD Low-Temperature Dryer"
          className="w-full px-3.5 py-2.5 border border-[#CBD5E1] rounded-lg bg-white text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#005EB8]"
        />
      </div>

      <div>
        <label htmlFor={`rfq-msg-${captchaScope}`} className="block text-sm font-medium text-[#0F172A] mb-1.5">
          Technical Requirements <span className="text-red-600">*</span>
        </label>
        <textarea
          id={`rfq-msg-${captchaScope}`}
          required
          rows={compact ? 3 : 4}
          value={message}
          onFocus={handleFirstInput}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share flow rate, dry solids concentration, target cake moisture, or technical requirements..."
          className="w-full px-3.5 py-2.5 border border-[#CBD5E1] rounded-lg bg-white text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#005EB8] resize-y"
        />
      </div>

      {/* Optional Technical Document Upload */}
      <div>
        <label htmlFor={`rfq-upload-${captchaScope}`} className="block text-sm font-medium text-[#0F172A] mb-1.5">
          Upload <span className="text-xs font-normal text-[#64748B]">(Optional — drawings or technical specifications, max 10 MB)</span>
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <input
            ref={fileInputRef}
            id={`rfq-upload-${captchaScope}`}
            type="file"
            accept={ACCEPTED_TYPES}
            disabled={uploading || status === 'submitting'}
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading || status === 'submitting'}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#005EB8] hover:text-[#005EB8] cursor-pointer disabled:opacity-60"
          >
            {uploading ? <Loader2 className="size-4 animate-spin text-[#005EB8]" /> : <Upload className="size-4 text-[#005EB8]" />}
            <span>{uploading ? 'Uploading...' : 'Upload'}</span>
          </button>

          {attachmentName ? (
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#BAE6FD] bg-slate-50 px-3 py-1.5 text-xs text-[#0F172A]">
              <Paperclip className="size-3.5 text-[#005EB8]" />
              <span className="max-w-[220px] truncate">{attachmentName}</span>
              <button
                type="button"
                onClick={clearAttachment}
                aria-label="Remove uploaded file"
                className="text-[#64748B] hover:text-red-600 cursor-pointer"
              >
                <X className="size-3.5" />
              </button>
            </div>
          ) : (
            <span className="text-xs text-[#64748B]">PDF, DOC/DOCX, XLS/XLSX, JPG, PNG, DWG, ZIP</span>
          )}
        </div>
        {uploadError ? (
          <p className="mt-1.5 text-xs text-red-600" role="alert">
            {uploadError}
          </p>
        ) : null}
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
        disabled={status === 'submitting' || uploading}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#005EB8] px-7 py-3 text-sm font-medium text-white hover:bg-[#004A94] transition-colors cursor-pointer disabled:opacity-60"
      >
        <Send className="w-4 h-4" />
        <span>{status === 'submitting' ? 'Submitting...' : 'Request Quote'}</span>
      </button>
    </form>
  )
}
