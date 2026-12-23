'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const ENDPOINT = '/api/powder-chalet-info-packet'
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']

/**
 * InfoPacketForm — sign-up form for the Powder Chalet Info Packet.
 *
 * Posts to our own API route, which forwards the lead to NurturePro/GHL and
 * keeps the webhook URL off the client. Without JavaScript the browser submits
 * the form normally and the route redirects to the thank-you page.
 */
export default function InfoPacketForm() {
  const router = useRouter()
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSending(true)
    setError('')

    const data = new FormData(e.currentTarget)
    const params = new URLSearchParams(window.location.search)
    UTM_KEYS.forEach((key) => {
      const value = params.get(key)
      if (value) data.set(key, value)
    })

    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      const result = await res.json()
      if (!res.ok) throw new Error(result.error)
      router.push('/powder-chalet-info-packet/thank-you')
    } catch (err) {
      const message = err instanceof Error && err.name === 'Error' ? err.message : ''
      setError(message || 'Your request did not go through. Please try again, or call (208) 262-3669.')
      setSending(false)
    }
  }

  return (
    <form className="pc-form" method="post" action={ENDPOINT} onSubmit={handleSubmit}>
      <div className="pc-form-row">
        <label htmlFor="pc-first">
          First name
          <input id="pc-first" name="firstName" autoComplete="given-name" maxLength={80} required />
        </label>
        <label htmlFor="pc-last">
          Last name
          <input id="pc-last" name="lastName" autoComplete="family-name" maxLength={80} required />
        </label>
      </div>
      <label htmlFor="pc-email">
        Email
        <input id="pc-email" name="email" type="email" autoComplete="email" maxLength={200} required />
      </label>
      <label htmlFor="pc-phone">
        Phone (optional)
        <input id="pc-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} />
      </label>
      <label htmlFor="pc-timeline">
        When are you hoping to buy?
        <select id="pc-timeline" name="timeline" defaultValue="" required>
          <option value="" disabled>Choose one</option>
          <option>As soon as the home is ready</option>
          <option>Within 6 months</option>
          <option>6 to 12 months</option>
          <option>Just looking for now</option>
        </select>
      </label>

      {/* Honeypot — hidden from people, filled in by bots */}
      <div className="pc-hp" aria-hidden="true">
        <label htmlFor="pc-company">
          Company
          <input id="pc-company" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="pc-check" htmlFor="pc-sms">
        <input id="pc-sms" name="smsConsent" type="checkbox" value="yes" />
        <span>
          Text me about The Powder Chalet. Optional. Message frequency varies, and message and
          data rates may apply. Reply STOP to opt out or HELP for help.
        </span>
      </label>

      <button type="submit" className="pc-btn" disabled={sending}>
        {sending ? 'Sending…' : 'Send Me the Property Features & Finishes'}
      </button>
      <p className="pc-form-error" role="alert">{error}</p>
      <p className="pc-fine">
        We use your details to send the packet and follow up about this home. See our{' '}
        <Link href="/privacy-policy">Privacy Policy</Link> and{' '}
        <Link href="/terms-of-service">Terms</Link>.
      </p>
    </form>
  )
}
