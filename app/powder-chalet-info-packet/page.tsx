import type { Metadata } from 'next'
import Image from 'next/image'
import InfoPacketForm from '@/components/InfoPacketForm'
import { FunnelFooter, FunnelHeader } from '@/components/FunnelShell'
import './funnel.css'

export const metadata: Metadata = {
  title: 'Get the Powder Chalet Info Packet',
  description:
    'Price, floor plan, renderings and finishes for The Powder Chalet, a new 4-bedroom mountain-modern home in Driggs, Idaho.',
  alternates: { canonical: '/powder-chalet-info-packet' },
  // Remove once a test sign-up has gone through, then add the page to sitemap.ts
  robots: { index: false, follow: false },
}

const facts = [
  ['2,270 sq ft', 'all on one level'],
  ['4 bed, 2.5 bath', 'one bedroom doubles as an office'],
  ['1/3 acre', 'corner lot in Shoshoni Plains'],
  ['Spring 2027', 'anticipated completion'],
]

const inside = [
  {
    img: 'kitchen',
    alt: 'Rendering of the vaulted kitchen with wood beams and a large island',
    title: 'Floor plan and rooms',
    text: 'The full layout with room sizes, plus renderings and finishes for the main rooms.',
  },
  {
    img: 'rear-patio',
    alt: 'Rendering of the covered rear patio and hot tub at sunset',
    title: 'What comes with the home',
    text: 'The hot tub, the covered and open patios, the oversized garage, and what is not included.',
  },
  {
    img: 'garage',
    alt: 'Rendering of the front exterior and garage',
    title: 'How it is built',
    text: 'Windows, insulation, heating, fresh-air system and siding, chosen for Teton Valley winters.',
  },
]

export default function InfoPacketPage() {
  return (
    <div className="pc">
      <FunnelHeader />
      <main>
        <div className="pc-hero">
          <div className="pc-hero-copy">
            <h1>Get the Powder Chalet Info Packet</h1>
            <p>
              Price, floor plan, renderings and finishes for a new mountain-modern home in Driggs,
              Idaho. Short-term rentals are permitted.
            </p>
          </div>
          <div className="pc-hero-img">
            <Image
              src="/powder-chalet/front.jpg"
              alt="Rendering of The Powder Chalet at sunset with the Tetons behind it"
              fill
              priority
              sizes="(max-width: 960px) 100vw, 60vw"
            />
          </div>
          <div className="pc-hero-form" id="get-the-packet">
            <h2>Where should we send it?</h2>
            <InfoPacketForm />
          </div>
        </div>

        <dl className="pc-facts">
          {facts.map(([value, label]) => (
            <div key={value}>
              <dt>{value}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>

        <div className="pc-band">
          <h2>What you&rsquo;ll find inside</h2>
          <div className="pc-inside">
            {inside.map((item) => (
              <div key={item.img}>
                <div className="pc-pic">
                  <Image src={`/powder-chalet/${item.img}.jpg`} alt={item.alt} fill sizes="(max-width: 760px) 100vw, 33vw" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="pc-now">
          <div className="pc-now-img">
            <Image
              src="/powder-chalet/progress-sunset-december-2026.jpg"
              alt="The Powder Chalet under construction in the snow at sunset, seen from the garage side"
              fill
              sizes="(max-width: 960px) 100vw, 60vw"
            />
          </div>
          <div className="pc-now-copy">
            <h2>Already taking shape</h2>
            <p>
              This is the home at sunset on December 15, 2026, framed and wrapped, with the windows
              in. We expect to finish in spring 2027.
            </p>
            <a href="#get-the-packet" className="pc-btn">Send Me the Property Features &amp; Finishes</a>
          </div>
        </div>
      </main>
      <FunnelFooter />
    </div>
  )
}
