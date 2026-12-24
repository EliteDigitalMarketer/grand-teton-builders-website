import Link from 'next/link'
import Script from 'next/script'

const FORM_ID = 'J7TDgS2Kml1qxnTpzFgL'
const FORM_NAME = 'Powder Chalet Buyer Info Packet Opt-in'

/**
 * InfoPacketForm: embeds the NurturePro/GHL opt-in form for the Powder Chalet
 * Info Packet. Fields, styling and the redirect to the thank-you page are all
 * set in the GHL form. form_embed.js resizes the iframe to fit its content.
 */
export default function InfoPacketForm() {
  return (
    <div className="pc-form">
      <div className="pc-form-frame">
        <iframe
          src={`https://link.nurturepro.io/widget/form/${FORM_ID}`}
          style={{ width: '100%', height: 715, border: 'none', display: 'block' }}
          id={`inline-${FORM_ID}`}
          data-layout="{'id':'INLINE'}"
          data-trigger-type="alwaysShow"
          data-trigger-value=""
          data-activation-type="alwaysActivated"
          data-activation-value=""
          data-deactivation-type="neverDeactivate"
          data-deactivation-value=""
          data-form-name={FORM_NAME}
          data-height="715"
          data-layout-iframe-id={`inline-${FORM_ID}`}
          data-form-id={FORM_ID}
          data-cookie-consent="true"
          data-cookie-consent-provider="auto"
          title={FORM_NAME}
        />
      </div>
      <Script src="https://link.nurturepro.io/js/form_embed.js" strategy="afterInteractive" />
      <p className="pc-fine">
        We use your details to send the packet and follow up about this home. See our{' '}
        <Link href="/privacy-policy">Privacy Policy</Link> and{' '}
        <Link href="/terms-of-service">Terms</Link>.
      </p>
    </div>
  )
}
