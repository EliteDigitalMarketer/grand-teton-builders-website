import { NextResponse } from 'next/server'

const THANK_YOU = '/powder-chalet-info-packet/thank-you'
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']

/**
 * Receives Info Packet sign-ups and forwards them to the NurturePro/GHL
 * workflow whose Inbound Webhook URL is set in GHL_INFO_PACKET_WEBHOOK_URL.
 * A lead is only sent on to the thank-you page once GHL has accepted it.
 */
export async function POST(request: Request) {
  const wantsJson = request.headers.get('accept')?.includes('application/json')

  const fail = (error: string, status: number) =>
    wantsJson
      ? NextResponse.json({ error }, { status })
      : new NextResponse(error, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
  const succeed = () =>
    wantsJson
      ? NextResponse.json({ ok: true })
      : new NextResponse(null, { status: 303, headers: { Location: THANK_YOU } })

  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return fail('Please fill in the form and try again.', 400)
  }

  const field = (name: string, max = 200) => {
    const value = form.get(name)
    return typeof value === 'string' ? value.trim().slice(0, max) : ''
  }

  // Honeypot: look successful to the bot, forward nothing
  if (field('company')) return succeed()

  const firstName = field('firstName', 80)
  const lastName = field('lastName', 80)
  const email = field('email')
  const phone = field('phone', 40)
  const smsConsent = field('smsConsent') === 'yes'

  if (!firstName || !lastName) return fail('Please enter your first and last name.', 400)
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('Please enter a valid email address.', 400)
  if (smsConsent && !phone) return fail('Please add a phone number, or untick the text message box.', 400)

  const unavailable = 'Your request did not go through. Please call (208) 262-3669 and we will send the packet.'
  const webhook = process.env.GHL_INFO_PACKET_WEBHOOK_URL
  if (!webhook) {
    console.error('GHL_INFO_PACKET_WEBHOOK_URL is not set; info packet lead was not delivered')
    return fail(unavailable, 503)
  }

  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        firstName,
        lastName,
        email,
        phone,
        timeline: field('timeline'),
        smsConsent,
        submittedAt: new Date().toISOString(),
        source: 'Powder Chalet Info Packet',
        ...Object.fromEntries(UTM_KEYS.map((key) => [key, field(key)])),
      }),
    })
    if (!res.ok) throw new Error(`GHL responded ${res.status}`)
  } catch (err) {
    console.error('Info packet lead was not delivered:', err)
    return fail(unavailable, 502)
  }

  return succeed()
}
