'use client'

import Script from 'next/script'

/**
 * TradesApplicationForm — embeds the NurturePro/GHL "Trades: Apply to Work
 * With Grand Teton Builders LLC" form (form ID ErMMCDlkkA2HB9B6wbID).
 *
 * The iframe is inlined from the embed snippet. The snippet's style used
 * height:100%, which collapses inside a normal-flow parent, so the initial
 * height is set from data-height (4983px); form_embed.js then auto-resizes
 * the iframe to the form's content via postMessage.
 */
export default function TradesApplicationForm() {
  return (
    <div style={{ width: '100%' }}>
      <iframe
        src="https://link.nurturepro.io/widget/form/ErMMCDlkkA2HB9B6wbID"
        style={{
          width: '100%',
          height: 4983,
          border: 'none',
          borderRadius: 8,
          display: 'block',
          background: '#fff',
        }}
        id="inline-ErMMCDlkkA2HB9B6wbID"
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name="Trades: Apply to Work With Grand Teton Builders LLC"
        data-height="4983"
        data-layout-iframe-id="inline-ErMMCDlkkA2HB9B6wbID"
        data-form-id="ErMMCDlkkA2HB9B6wbID"
        data-cookie-consent="true"
        data-cookie-consent-provider="auto"
        title="Trades: Apply to Work With Grand Teton Builders LLC"
      />
      <Script
        src="https://link.nurturepro.io/js/form_embed.js"
        strategy="afterInteractive"
      />
    </div>
  )
}
