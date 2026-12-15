import crypto from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

const MAX_BYTES = 10 * 1024 * 1024 // 10 MB
const ALLOWED_EXT = new Set(['.pdf', '.doc', '.docx', '.xls', '.xlsx', '.jpg', '.jpeg', '.png', '.dwg', '.zip'])

const MIME_BY_EXT: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.xls': 'application/vnd.ms-excel',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.dwg': 'application/acad',
  '.zip': 'application/zip',
}

function sha256Hex(data: Buffer | string): string {
  return crypto.createHash('sha256').update(data).digest('hex')
}

function hmac(key: Buffer | string, data: string): Buffer {
  return crypto.createHmac('sha256', key).update(data, 'utf8').digest()
}

function signR2Put(params: {
  endpoint: string
  bucket: string
  objectKey: string
  accessKeyId: string
  secretAccessKey: string
  contentType: string
  body: Buffer
}) {
  const endpointUrl = new URL(params.endpoint)
  const host = endpointUrl.host
  const encodedKey = params.objectKey
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/')
  const canonicalUri = `/${encodeURIComponent(params.bucket)}/${encodedKey}`
  const targetUrl = `${endpointUrl.origin}${canonicalUri}`

  const now = new Date()
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '')
  const dateStamp = amzDate.slice(0, 8)
  const region = 'auto'
  const service = 's3'
  const payloadHash = sha256Hex(params.body)

  const canonicalHeaders =
    `content-type:${params.contentType}\n` +
    `host:${host}\n` +
    `x-amz-content-sha256:${payloadHash}\n` +
    `x-amz-date:${amzDate}\n`
  const signedHeaders = 'content-type;host;x-amz-content-sha256;x-amz-date'

  const canonicalRequest = [
    'PUT',
    canonicalUri,
    '',
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join('\n')

  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`
  const stringToSign = [
    'AWS4-HMAC-SHA256',
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join('\n')

  const kDate = hmac(`AWS4${params.secretAccessKey}`, dateStamp)
  const kRegion = hmac(kDate, region)
  const kService = hmac(kRegion, service)
  const kSigning = hmac(kService, 'aws4_request')
  const signature = crypto.createHmac('sha256', kSigning).update(stringToSign, 'utf8').digest('hex')

  const authorization = `AWS4-HMAC-SHA256 Credential=${params.accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`

  return {
    url: targetUrl,
    headers: {
      'Content-Type': params.contentType,
      'x-amz-content-sha256': payloadHash,
      'x-amz-date': amzDate,
      Authorization: authorization,
    },
  }
}

export async function POST(request: NextRequest) {
  const endpoint = process.env.R2_S3_ENDPOINT?.trim()
  const bucket = process.env.R2_BUCKET_NAME?.trim()
  const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim()
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim()
  const publicPrefix = (
    process.env.R2_PUBLIC_URL_PREFIX?.trim() ||
    'https://pub-c7a22068052144a5805830c30d280128.r2.dev'
  ).replace(/\/+$/, '')

  if (!endpoint || !bucket || !accessKeyId || !secretAccessKey) {
    return NextResponse.json({ error: 'File upload storage is not configured.' }, { status: 503 })
  }

  let formData: FormData
  try {
    formData = await request.formData()
  } catch {
    return NextResponse.json({ error: 'Invalid upload payload.' }, { status: 400 })
  }

  const file = formData.get('file')
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'No file selected.' }, { status: 400 })
  }

  if (file.size <= 0) {
    return NextResponse.json({ error: 'Uploaded file is empty.' }, { status: 400 })
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: 'File exceeds the 10 MB maximum size limit.' }, { status: 400 })
  }

  const rawName = file.name || 'attachment'
  const dotIdx = rawName.lastIndexOf('.')
  const ext = dotIdx >= 0 ? rawName.slice(dotIdx).toLowerCase() : ''
  if (!ALLOWED_EXT.has(ext)) {
    return NextResponse.json(
      { error: 'Unsupported file type. Allowed: PDF, DOC/DOCX, XLS/XLSX, JPG, PNG, DWG, ZIP.' },
      { status: 400 },
    )
  }

  const baseName = rawName
    .slice(0, dotIdx >= 0 ? dotIdx : rawName.length)
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'file'

  const rand = crypto.randomBytes(6).toString('hex')
  const objectKey = `site-assets/jindiglobal/inquiries/${Date.now()}-${rand}-${baseName}${ext}`
  const contentType = MIME_BY_EXT[ext] || 'application/octet-stream'
  const buffer = Buffer.from(await file.arrayBuffer())

  const signed = signR2Put({
    endpoint,
    bucket,
    objectKey,
    accessKeyId,
    secretAccessKey,
    contentType,
    body: buffer,
  })

  try {
    const uploadRes = await fetch(signed.url, {
      method: 'PUT',
      headers: signed.headers,
      body: buffer,
    })
    if (!uploadRes.ok) {
      const errText = await uploadRes.text().catch(() => '')
      console.error('[api/inquiries/upload] R2 PUT failed:', uploadRes.status, errText)
      return NextResponse.json({ error: 'Unable to upload file at this moment.' }, { status: 502 })
    }
  } catch (err) {
    console.error('[api/inquiries/upload] network error:', err)
    return NextResponse.json({ error: 'Unable to upload file at this moment.' }, { status: 502 })
  }

  return NextResponse.json(
    {
      ok: true,
      url: `${publicPrefix}/${objectKey}`,
      fileName: rawName.slice(0, 140),
      size: file.size,
    },
    { status: 201 },
  )
}
