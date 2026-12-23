'use client'

export default function PrintButton() {
  return (
    <button type="button" className="pc-btn pc-btn-line" onClick={() => window.print()}>
      Print or Save as PDF
    </button>
  )
}
