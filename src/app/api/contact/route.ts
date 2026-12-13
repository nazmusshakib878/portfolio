import nodemailer from 'nodemailer'
import { portfolioData } from '@/data/portfolio'
import { contactSchema } from '@/lib/contact'

export const runtime = 'nodejs'

// This limits bursts within one server instance; hosting-level protection is
// still needed for a shared limit across multiple instances.
const requests = new Map<string, { count: number; expires: number }>()

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  const host = request.headers.get('host')
  if (origin) {
    try {
      if (new URL(origin).host !== host) return Response.json({ message: 'Invalid request.' }, { status: 403 })
    } catch {
      return Response.json({ message: 'Invalid request.' }, { status: 403 })
    }
  }

  const ip = (request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown').slice(0, 100)
  const now = Date.now()
  for (const [key, entry] of requests) if (entry.expires <= now) requests.delete(key)
  if (requests.size >= 5000 && !requests.has(ip)) {
    return Response.json({ message: 'Too many requests. Please try again later.' }, { status: 429 })
  }
  const entry = requests.get(ip)
  if (entry && entry.count >= 5) {
    return Response.json({ message: 'Too many requests. Please try again later.' }, { status: 429 })
  }
  if (entry) entry.count += 1
  else requests.set(ip, { count: 1, expires: now + 15 * 60_000 })

  let input: unknown
  try {
    const text = await request.text()
    if (text.length > 5000) return Response.json({ message: 'Request is too large.' }, { status: 413 })
    input = JSON.parse(text)
  } catch {
    return Response.json({ message: 'Invalid request.' }, { status: 400 })
  }
  const parsed = contactSchema.safeParse(input)
  if (!parsed.success) return Response.json({ message: 'Please check the form fields.' }, { status: 400 })

  const hostName = process.env.SMTP_HOST?.trim()
  const user = process.env.SMTP_USER?.trim()
  const pass = process.env.SMTP_PASS || process.env.SMTP_PASSWORD
  const from = process.env.SMTP_FROM?.trim() || user
  const port = Number(process.env.SMTP_PORT || '587')
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : port === 465
  if (!hostName || !user || !pass || !from || !Number.isInteger(port) || port < 1 || port > 65535) {
    return Response.json({ message: 'Message delivery is unavailable.' }, { status: 503 })
  }

  const { name, email, projectType, message } = parsed.data
  const transport = nodemailer.createTransport({
    host: hostName,
    port,
    secure,
    requireTLS: !secure,
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  })

  try {
    await transport.sendMail({
      from,
      to: portfolioData.email,
      replyTo: email,
      subject: `Portfolio inquiry: ${projectType}`,
      text: `Name: ${name}\nEmail: ${email}\nInquiry topic: ${projectType}\n\n${message}`,
    })
    return Response.json({ message: 'Your message was sent successfully.' })
  } catch {
    return Response.json({ message: 'Message delivery failed.' }, { status: 502 })
  } finally {
    transport.close()
  }
}
