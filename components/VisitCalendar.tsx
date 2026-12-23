import Script from 'next/script'

/**
 * NurturePro/GHL booking calendar for Powder Chalet site visits.
 * Set the ID from the calendar's embed code (the part after /widget/booking/).
 * Until it is set, buyers are asked to call instead.
 */
const CALENDAR_ID = ''

export default function VisitCalendar() {
  if (!CALENDAR_ID) {
    return (
      <div className="pc-calendar pc-calendar-empty">
        <p>Call us and we&rsquo;ll find a time that works for you.</p>
        <a href="tel:+12082623669" className="pc-btn">Call (208) 262-3669</a>
      </div>
    )
  }

  return (
    <div className="pc-calendar">
      <iframe
        src={`https://link.nurturepro.io/widget/booking/${CALENDAR_ID}`}
        id={`${CALENDAR_ID}_powder-chalet`}
        title="Schedule a visit to The Powder Chalet"
        scrolling="no"
      />
      {/* Resizes the calendar to fit its content */}
      <Script src="https://link.nurturepro.io/js/form_embed.js" strategy="afterInteractive" />
    </div>
  )
}
