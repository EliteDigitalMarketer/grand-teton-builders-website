import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import SchemaOrg from '@/components/SchemaOrg'
import FloorPlan from '@/components/FloorPlan'
import InfoPacketForm from '@/components/InfoPacketForm'
import '../powder-chalet-info-packet/funnel.css'

export const metadata: Metadata = {
  title: 'The Powder Chalet | New 4-Bedroom Mountain Modern Home for Sale in Driggs, Idaho',
  description:
    'The Powder Chalet at 1230 Wind River Trail — a new 4-bedroom mountain modern home on 0.33 acres in Driggs, Idaho with Teton views, 2,270 sq ft, 2.5 baths, an oversized 2-car garage, and a hot tub included. Under construction, anticipated spring 2027.',
  alternates: {
    canonical:
      'https://grand-teton-builders.vercel.app/new-construction-home-for-sale-driggs-idaho',
  },
  openGraph: {
    title: 'The Powder Chalet | New 4-Bedroom Mountain Modern Home for Sale in Driggs, Idaho',
    description:
      'The Powder Chalet at 1230 Wind River Trail — a new 4-bedroom mountain modern home on 0.33 acres in Driggs, Idaho with Teton views, 2,270 sq ft, 2.5 baths, an oversized 2-car garage, and a hot tub included. Under construction, anticipated spring 2027.',
    url: 'https://grand-teton-builders.vercel.app/new-construction-home-for-sale-driggs-idaho',
    images: [
      {
        url: '/powder-chalet-driggs-idaho-front-elevation-teton-backdrop-16-9.png',
        width: 1672,
        height: 941,
        alt: 'The Powder Chalet — new 4-bedroom mountain modern home at 1230 Wind River Trail in Driggs, Idaho with the Grand Tetons behind it',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/powder-chalet-driggs-idaho-front-elevation-teton-backdrop-16-9.png'],
  },
}

const propertySchema = {
  '@context': 'https://schema.org',
  '@type': 'SingleFamilyResidence',
  name: 'The Powder Chalet — 1230 Wind River Trail, Driggs, Idaho',
  alternateName: 'The Powder Chalet',
  description:
    'The Powder Chalet is a new 4-bedroom mountain modern home on a 0.33-acre corner lot in Driggs, Idaho with Teton views. Features include 2,270 sq ft of single-level living, a vaulted great room, primary suite, office/flex bedroom, 2.5 bathrooms, a 680 sq ft attached 2-car garage, 240 sq ft of covered patio plus 360 sq ft uncovered, and an included hot tub. Under construction in Shoshoni Plains, Teton Valley, with completion anticipated in spring 2027.',
  image: [
    'https://grand-teton-builders.vercel.app/powder-chalet-driggs-idaho-front-elevation-teton-backdrop-16-9.png',
    'https://grand-teton-builders.vercel.app/powder-chalet-driggs-idaho-home-for-sale-front-porch-stone-accents-rendering-4-3.png',
    'https://grand-teton-builders.vercel.app/powder-chalet-driggs-idaho-home-for-sale-front-exterior-garage-rendering-4-3.png',
    'https://grand-teton-builders.vercel.app/powder-chalet-driggs-idaho-home-for-sale-garage-side-exterior-rendering-4-3.png',
    'https://grand-teton-builders.vercel.app/powder-chalet-driggs-idaho-home-for-sale-side-exterior-lawn-rendering-4-3.png',
    'https://grand-teton-builders.vercel.app/powder-chalet-driggs-idaho-home-for-sale-rear-patio-hot-tub-rendering-4-3.png',
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1230 Wind River Trail',
    addressLocality: 'Driggs',
    addressRegion: 'ID',
    postalCode: '83422',
    addressCountry: 'US',
  },
  numberOfBedrooms: 4,
  numberOfBathroomsTotal: 2.5,
  numberOfFullBathrooms: 2,
  numberOfPartialBathrooms: 1,
  floorSize: {
    '@type': 'QuantitativeValue',
    value: 2270,
    unitCode: 'FTK',
  },
  lotSize: {
    '@type': 'QuantitativeValue',
    value: 0.33,
    unitCode: 'ACR',
  },
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Teton views' },
    { '@type': 'LocationFeatureSpecification', name: '0.33-acre corner lot' },
    { '@type': 'LocationFeatureSpecification', name: 'Vaulted great room with Douglas fir beams, open to dining and kitchen' },
    { '@type': 'LocationFeatureSpecification', name: '8.5 ft kitchen island and walk-in pantry' },
    { '@type': 'LocationFeatureSpecification', name: 'Primary suite with walk-in closet' },
    { '@type': 'LocationFeatureSpecification', name: 'Office/flex bedroom with closet' },
    { '@type': 'LocationFeatureSpecification', name: 'Attached 2-car garage (680 sq ft) with 9 ft tall door' },
    { '@type': 'LocationFeatureSpecification', name: 'Single-level living' },
    { '@type': 'LocationFeatureSpecification', name: '240 sq ft covered patio and 360 sq ft uncovered patio, with hot tub included' },
    { '@type': 'LocationFeatureSpecification', name: 'Cedar-toned LP SmartSide siding with stone veneer accents' },
  ],
  provider: {
    '@type': 'LocalBusiness',
    name: 'Grand Teton Builders',
    url: 'https://grand-teton-builders.vercel.app',
    telephone: '+1-208-262-3669',
    email: 'Hello@grandtetonbuilders.com',
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://grand-teton-builders.vercel.app',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'The Powder Chalet — New 4-Bedroom Home in Driggs, Idaho',
      item: 'https://grand-teton-builders.vercel.app/new-construction-home-for-sale-driggs-idaho',
    },
  ],
}

const specs = [
  { label: 'Home Name', value: 'The Powder Chalet' },
  { label: 'Address', value: '1230 Wind River Trail' },
  { label: 'Subdivision', value: 'Shoshoni Plains' },
  { label: 'Location', value: 'Driggs, Idaho 83422' },
  { label: 'Lot Size', value: '0.33 acre corner lot' },
  { label: 'Views', value: 'Teton views' },
  { label: 'Home Style', value: 'Mountain Modern' },
  { label: 'Finished Living Area', value: '2,270 sq ft' },
  { label: 'Bedrooms', value: '4, including office/flex' },
  { label: 'Bathrooms', value: '2 full, 1 half' },
  { label: 'Layout', value: 'Single-level' },
  { label: 'Garage', value: '680 sq ft, 2-car, 9 ft tall door' },
  { label: 'Patio', value: '240 sq ft covered, 360 sq ft uncovered' },
  { label: 'Hot Tub', value: 'Included' },
  { label: 'Rentals', value: 'Short-term rentals permitted' },
  { label: 'Status', value: 'Under construction' },
  { label: 'Anticipated Completion', value: 'Spring 2027' },
]

const features = [
  '2,270 sq ft of single-level living in Shoshoni Plains',
  '0.33-acre corner lot with Teton views',
  '4 bedrooms, including a vaulted office/flex room with closet',
  '2.5 bathrooms, with dual vanities in both full baths',
  'Vaulted ceilings with exposed Douglas fir beams',
  'Three-sided electric fireplace with timber mantel, bench, and plaster surround',
  '8.5 ft kitchen island, two-tone slim Shaker cabinetry, and quartz countertops',
  '33-inch Ruvati workstation sink and walk-in pantry',
  'Primary suite with freestanding soaking tub, rain shower, and walk-in closet',
  'Dedicated laundry/mudroom and owner’s lock-off closet',
  '600 sq ft of patio (240 covered, 360 uncovered) with a three-panel glass slider',
  'Hot tub included',
  'Oversized 680 sq ft two-car garage with 9 ft tall door',
  'Cedar-toned LP SmartSide siding with stone veneer accents',
  'Andersen 100 Series windows and spray foam insulation',
  'Heat pump heating and cooling, dual water heaters, and whole-home ERV',
  'Premium LVP flooring',
  'Short-term rentals permitted',
]

const renderings = [
  {
    src: '/powder-chalet-driggs-idaho-front-elevation-teton-backdrop-4-3.png',
    alt: 'The Powder Chalet — straight-on front elevation rendering at sunset with the Grand Tetons behind the new 4-bedroom home in Driggs Idaho',
    caption: 'Front elevation',
  },
  {
    src: '/powder-chalet-driggs-idaho-home-for-sale-front-porch-stone-accents-rendering-4-3.png',
    alt: 'The Powder Chalet — front porch rendering showing the stone chimney, stone accents, and covered patio of the new mountain modern home in Driggs Idaho',
    caption: 'Front porch & stone accents',
  },
  {
    src: '/powder-chalet-driggs-idaho-home-for-sale-front-exterior-garage-rendering-4-3.png',
    alt: 'The Powder Chalet — front exterior rendering showing the attached 2-car garage and driveway of the new mountain modern home in Driggs Idaho',
    caption: 'Front exterior with garage',
  },
  {
    src: '/powder-chalet-driggs-idaho-home-for-sale-garage-side-exterior-rendering-4-3.png',
    alt: 'The Powder Chalet — garage-side exterior rendering showing the gabled roofline and material rhythm of the new mountain modern home in Driggs Idaho',
    caption: 'Garage side',
  },
  {
    src: '/powder-chalet-driggs-idaho-home-for-sale-side-exterior-lawn-rendering-4-3.png',
    alt: 'The Powder Chalet — side elevation rendering showing wood siding, dark wainscot, and the covered patio of the new mountain modern home in Driggs Idaho',
    caption: 'Side elevation',
  },
  {
    src: '/powder-chalet-driggs-idaho-home-for-sale-rear-patio-hot-tub-rendering-4-3.png',
    alt: 'The Powder Chalet — rear elevation rendering showing the covered patio, outdoor living area, and hot tub designed for four-season mountain use at 1230 Wind River Trail in Driggs Idaho',
    caption: 'Rear with outdoor living',
  },
]

const whyDriggs = [
  {
    title: 'Teton Valley Setting',
    desc: 'Driggs sits in the heart of Teton Valley with views of the Teton Range, offering one of the most dramatic mountain backdrops in the American West.',
  },
  {
    title: 'Grand Targhee Access',
    desc: 'About 11 miles from Grand Targhee Resort and close to the ski shuttle. Targhee is known for deep powder, lighter crowds, and year-round mountain recreation.',
  },
  {
    title: 'Four-Season Living',
    desc: 'Skiing and snowshoeing in winter, hiking, cycling, and fly fishing in summer. Driggs offers genuine mountain living in every season.',
  },
  {
    title: 'Jackson-Adjacent Value',
    desc: 'Access to the Jackson Hole lifestyle at a fraction of the price, with more land, less congestion, and a stronger sense of community.',
  },
  {
    title: 'Small-Town Mountain Feel',
    desc: 'A real mountain town with local character, growing amenities, and a welcoming community of full-time residents and second-home owners.',
  },
  {
    title: 'Flexible Ownership',
    desc: 'Live here full time, keep it as a second home, or rent it to guests when you are away. Short-term rentals are permitted, subject to applicable rules and approvals.',
  },
]

const faqs = [
  {
    q: 'Is The Powder Chalet available for purchase?',
    a: 'Yes. The Powder Chalet at 1230 Wind River Trail is a new 4-bedroom mountain modern home in Shoshoni Plains, Driggs, Idaho. It is under construction, with completion anticipated in spring 2027. Request the info packet on this page for pricing, the floor plan, and full details.',
  },
  {
    q: 'How big is The Powder Chalet and what is the floor plan?',
    a: 'The Powder Chalet offers 2,270 sq ft of finished single-level living with 4 bedrooms and 2.5 bathrooms, including a vaulted great room, dining area, kitchen with an 8.5 ft island and walk-in pantry, a primary suite with walk-in closet, two additional bedrooms in a separate wing, and a 4th bedroom designed as a flexible office or guest room with closet. The home also includes a 680 sq ft attached 2-car garage with a 9 ft tall door and 600 sq ft of rear patio: 240 sq ft covered and 360 sq ft uncovered. It sits on a 0.33-acre corner lot with Teton views.',
  },
  {
    q: 'Can I select finishes or make changes to the home?',
    a: 'The Powder Chalet is already under construction with a coordinated set of designer finishes, which are described in the info packet. Contact Grand Teton Builders to ask whether any selections are still open.',
  },
  {
    q: 'Is The Powder Chalet a custom home or a spec home?',
    a: 'The Powder Chalet is a mountain modern spec home built by Grand Teton Builders to the same quality standards as our custom homes. It is designed to reflect the mountain lifestyle of Teton Valley without requiring a buyer to manage a full custom build process from the ground up.',
  },
  {
    q: 'Where is The Powder Chalet located?',
    a: 'The Powder Chalet is located at 1230 Wind River Trail in the Shoshoni Plains subdivision in Driggs, Idaho, in the heart of Teton Valley. The 0.33-acre corner lot offers Teton views, with easy access to Grand Targhee Resort, Jackson Hole, and four-season mountain recreation.',
  },
  {
    q: 'Can I schedule a private tour or site visit?',
    a: 'Yes. We welcome qualified buyers to schedule site visits and private conversations about The Powder Chalet. Call 208-262-3669 or email Hello@grandtetonbuilders.com to arrange a visit. The home is under construction, so every visit is accompanied.',
  },
  {
    q: 'Is The Powder Chalet a good fit for second-home or full-time buyers?',
    a: 'Both. With single-level living, 4 bedrooms including an office/flex room, generous storage, and an attached 2-car garage, The Powder Chalet is designed to work equally well for full-time mountain residents, second-home buyers, and remote-work-friendly lifestyle buyers in Teton Valley.',
  },
]

// Built from the visible FAQs so search engines and buyers see the same answers
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export default function DriggsHomePage() {
  return (
    <>
      <SchemaOrg schema={propertySchema} />
      <SchemaOrg schema={breadcrumbSchema} />
      <SchemaOrg schema={faqSchema} />

      <Nav />

      <main>
        {/* HERO */}
        <section
          className="hero hero-chalet"
          style={{ paddingTop: 116 }}
          aria-label="The Powder Chalet hero"
        >
          <div className="hero-content">
            <p className="hero-eyebrow">Under Construction &mdash; 1230 Wind River Trail</p>
            <h1>
              The Powder Chalet<br />
              in <em>Driggs, Idaho</em>
            </h1>
            <p>
              A new 4-bedroom mountain modern home with 2,270 sq ft of single-level
              living, 2.5 baths, oversized 2-car garage, and hot tub included &mdash;
              designed for refined Teton Valley living.
            </p>
            <div className="hero-actions">
              <a href="#inquiry" className="btn-primary">
                Get the Info Packet
              </a>
              <a href="#details" className="btn-outline">
                View Property Details
              </a>
            </div>
          </div>
          <div className="hero-scroll" aria-hidden="true">Scroll</div>
        </section>

        {/* PROPERTY OVERVIEW */}
        <section
          id="details"
          style={{ background: 'var(--charcoal)', padding: '80px 5vw' }}
          aria-labelledby="property-overview-heading"
        >
          <p className="section-eyebrow" style={{ color: 'var(--brass)' }}>Property Snapshot</p>
          <h2
            className="section-title"
            id="property-overview-heading"
            style={{ color: 'var(--limestone)' }}
          >
            The Powder Chalet &mdash; 1230 Wind River Trail
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '2px',
              marginTop: 48,
              border: '1px solid rgba(176,138,74,0.2)',
            }}
            role="list"
            aria-label="Property specifications"
          >
            {specs.map(({ label, value }) => (
              <div
                key={label}
                role="listitem"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  padding: '28px 24px',
                  borderBottom: '1px solid rgba(176,138,74,0.1)',
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'rgba(231,224,210,0.4)',
                    marginBottom: 8,
                  }}
                >
                  {label}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-gfs-didot)',
                    fontSize: 18,
                    color: 'var(--limestone)',
                    letterSpacing: '0.02em',
                  }}
                >
                  {value}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* DESCRIPTION */}
        <section
          style={{ background: 'var(--snowfield)', padding: '96px 5vw' }}
          aria-labelledby="description-heading"
        >
          <div className="home-about">
            <div>
              <p className="section-eyebrow">About The Powder Chalet</p>
              <h2 className="section-title" id="description-heading">
                A New 4-Bedroom Mountain Modern Home Built for Teton Valley Living
              </h2>
              <div className="home-about-copy">
              <p className="section-sub" style={{ maxWidth: '100%', marginBottom: 24 }}>
                Welcome to The Powder Chalet at 1230 Wind River Trail &mdash; a new
                4-bedroom mountain modern home designed for comfortable year-round
                living in Driggs, Idaho. Sited on a 0.33-acre corner lot with Teton
                views, the home features cedar-toned LP SmartSide siding, black
                board-and-batten accents, stone veneer,
                black-framed windows, and a low-profile roofline that creates a
                refined Teton Valley look &mdash; both contemporary and rooted in
                its mountain setting.
              </p>
              <p
                style={{
                  fontSize: 14,
                  fontWeight: 300,
                  letterSpacing: '0.03em',
                  color: 'var(--text-mid)',
                  lineHeight: 1.85,
                  marginBottom: 20,
                }}
              >
                Inside, the floor plan centers around a vaulted great room with exposed Douglas
                fir beams and a three-sided electric fireplace, open to the dining area and
                kitchen. The kitchen includes an 8.5 ft island, two-tone slim Shaker cabinetry,
                quartz countertops, and a walk-in pantry, and a three-panel glass slider
                connects the living space to the rear patio.
              </p>
              <p
                style={{
                  fontSize: 14,
                  fontWeight: 300,
                  letterSpacing: '0.03em',
                  color: 'var(--text-mid)',
                  lineHeight: 1.85,
                  marginBottom: 20,
                }}
              >
                The private primary suite includes a walk-in closet and a spa-style bath with a
                freestanding soaking tub, rain shower, and dual vanity. Two additional bedrooms sit in a separate wing of
                the home, creating practical separation for family or guests. The fourth
                bedroom includes a closet and is designed as a flexible office/bedroom
                space, making it ideal for remote work, guest use, a bunk room, hobby room,
                or additional sleeping space.
              </p>
              <p
                style={{
                  fontSize: 14,
                  fontWeight: 300,
                  letterSpacing: '0.03em',
                  color: 'var(--text-mid)',
                  lineHeight: 1.85,
                }}
              >
                Built with mountain living in mind, The Powder Chalet also includes a
                dedicated laundry/mudroom, an owner&rsquo;s lock-off closet, and an oversized
                680 sq ft two-car garage with a 9 ft tall door for lifted trucks, vans, and
                roof racks. The rear patio, 240 sq ft covered and 360 sq ft uncovered, has room for outdoor
                dining and the included hot tub.
              </p>
              </div>
            </div>
            <div className="home-about-img">
              <Image
                src="/powder-chalet-driggs-idaho-home-for-sale-front-porch-stone-accents-rendering-1-1.png"
                alt="The Powder Chalet — rendering of the new 4-bedroom mountain modern home at 1230 Wind River Trail in Driggs, Idaho at sunset"
                width={1254}
                height={1254}
                sizes="(max-width: 1500px) 100vw, 50vw"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* FLOOR PLAN */}
        <section
          id="floor-plan"
          style={{ background: '#fffdf8', padding: '96px 5vw' }}
          aria-labelledby="floor-plan-heading"
        >
          <p className="section-eyebrow">Floor Plan</p>
          <h2 className="section-title" id="floor-plan-heading">
            Single-Level Living, Room by Room
          </h2>
          <p className="section-sub">
            Everything is on one level, with the primary suite set apart from the two
            guest bedrooms.
          </p>
          <FloorPlan />
          <p style={{ fontSize: 13, color: 'var(--text-mid)' }}>
            Simplified for illustration. Room sizes are approximate and may change.
          </p>
        </section>

        {/* RENDERINGS GALLERY */}
        <section
          style={{ background: 'var(--charcoal)', padding: '96px 5vw' }}
          aria-labelledby="renderings-heading"
        >
          <p className="section-eyebrow" style={{ color: 'var(--brass)' }}>Renderings</p>
          <h2
            className="section-title"
            id="renderings-heading"
            style={{ color: 'var(--limestone)' }}
          >
            The Powder Chalet in Detail
          </h2>
          <p className="section-sub" style={{ color: 'rgba(231,224,210,0.6)' }}>
            Architectural renderings of the new 4-bedroom mountain modern home at
            1230 Wind River Trail, Driggs, Idaho. Furniture, decor and landscaping
            shown are illustrative and not included.
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 24,
              marginTop: 48,
            }}
            role="list"
            aria-label="The Powder Chalet renderings"
          >
            {renderings.map(({ src, alt, caption }) => (
              <figure
                key={src}
                role="listitem"
                style={{
                  margin: 0,
                  background: 'rgba(255,255,255,0.04)',
                  borderTop: '2px solid rgba(176,138,74,0.3)',
                }}
              >
                <Image
                  src={src}
                  alt={alt}
                  width={1448}
                  height={1086}
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                  loading="lazy"
                />
                <figcaption
                  style={{
                    padding: '18px 22px',
                    fontSize: 11,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'rgba(231,224,210,0.6)',
                  }}
                >
                  {caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* FEATURES */}
        <section
          style={{ background: 'var(--limestone)', padding: '96px 5vw' }}
          aria-labelledby="features-heading"
        >
          <p className="section-eyebrow">Home Features</p>
          <h2 className="section-title" id="features-heading">
            What&rsquo;s Included at The Powder Chalet
          </h2>
          <ul
            style={{
              listStyle: 'none',
              marginTop: 40,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '14px 32px',
              maxWidth: 1100,
            }}
            aria-label="Home features list"
          >
            {features.map((feat) => (
              <li
                key={feat}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                  fontSize: 14,
                  fontWeight: 400,
                  letterSpacing: '0.02em',
                  color: 'var(--charcoal)',
                  lineHeight: 1.6,
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    display: 'block',
                    width: 6,
                    height: 6,
                    background: 'var(--brass)',
                    marginTop: 8,
                    flexShrink: 0,
                  }}
                />
                {feat}
              </li>
            ))}
          </ul>
        </section>

        {/* WHY DRIGGS */}
        <section
          style={{ background: 'var(--charcoal)', padding: '96px 5vw' }}
          aria-labelledby="driggs-heading"
        >
          <p className="section-eyebrow" style={{ color: 'var(--brass)' }}>Location</p>
          <h2
            className="section-title"
            id="driggs-heading"
            style={{ color: 'var(--limestone)' }}
          >
            Why Buyers Choose Driggs, Idaho
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 32,
              marginTop: 48,
            }}
          >
            {whyDriggs.map(({ title, desc }) => (
              <div
                key={title}
                style={{
                  padding: '32px 28px',
                  background: 'rgba(255,255,255,0.04)',
                  borderTop: '2px solid rgba(176,138,74,0.3)',
                }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-gfs-didot)',
                    fontSize: 18,
                    color: 'var(--limestone)',
                    marginBottom: 12,
                    letterSpacing: '0.02em',
                    fontWeight: 400,
                  }}
                >
                  {title}
                </h3>
                <p
                  style={{
                    fontSize: 13,
                    fontWeight: 300,
                    color: 'rgba(231,224,210,0.55)',
                    lineHeight: 1.8,
                    letterSpacing: '0.03em',
                  }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section
          style={{ background: 'var(--snowfield)', padding: '96px 5vw' }}
          aria-labelledby="faq-heading"
        >
          <p className="section-eyebrow">Common Questions</p>
          <h2 className="section-title" id="faq-heading">
            Frequently Asked Questions
          </h2>
          <div style={{ marginTop: 48, maxWidth: 820 }}>
            {faqs.map(({ q, a }, i) => (
              <div
                key={i}
                style={{
                  borderBottom: '1px solid rgba(31,36,33,0.12)',
                  padding: '28px 0',
                }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-gfs-didot)',
                    fontSize: 18,
                    fontWeight: 400,
                    color: 'var(--charcoal)',
                    marginBottom: 12,
                    letterSpacing: '0.02em',
                  }}
                >
                  {q}
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    fontWeight: 300,
                    color: 'var(--slate)',
                    lineHeight: 1.8,
                    letterSpacing: '0.03em',
                  }}
                >
                  {a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* INQUIRY */}
        <section
          id="inquiry"
          className="contact"
          style={{ padding: '96px 5vw' }}
          aria-labelledby="inquiry-heading"
        >
          <p className="section-eyebrow">Get in Touch</p>
          <h2 className="section-title" id="inquiry-heading">
            Get the Powder Chalet Info Packet
          </h2>
          <p className="section-sub">
            Price, floor plan, renderings and finishes, all in one place. Tell us
            where to send it, or call to talk with the builder.
          </p>
          <div className="contact-inner" style={{ marginTop: 56 }}>
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-item-icon" aria-hidden="true">&#x1F4CD;</div>
                <div>
                  <div className="contact-item-label">Property Address</div>
                  <div className="contact-item-val">1230 Wind River Trail, Driggs, ID</div>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon" aria-hidden="true">&#x1F4DE;</div>
                <div>
                  <div className="contact-item-label">Phone</div>
                  <div className="contact-item-val">
                    <a href="tel:+12082623669" style={{ color: '#fff', textDecoration: 'none' }}>
                      (208) 262-3669
                    </a>
                  </div>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon" aria-hidden="true">&#x2709;</div>
                <div>
                  <div className="contact-item-label">Email</div>
                  <div className="contact-item-val">
                    <a href="mailto:Hello@grandtetonbuilders.com" style={{ color: '#fff', textDecoration: 'none' }}>
                      Hello@grandtetonbuilders.com
                    </a>
                  </div>
                </div>
              </div>
              <div className="contact-highlight">
                <p className="contact-highlight-title">Under Construction</p>
                <p className="contact-highlight-body">
                  The Powder Chalet is under construction, with completion
                  anticipated in spring 2027.
                </p>
              </div>
              <div style={{ marginTop: 24 }}>
                <p
                  style={{
                    fontSize: 12,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--brass)',
                    marginBottom: 12,
                  }}
                >
                  Also Explore
                </p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <li>
                    <Link
                      href="/projects"
                      style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', textDecoration: 'none', letterSpacing: '0.03em' }}
                    >
                      View All Projects
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/custom-home-builders-driggs-idaho"
                      style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', textDecoration: 'none', letterSpacing: '0.03em' }}
                    >
                      Build a Custom Home in Driggs, Idaho
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/spec-homes-driggs-idaho"
                      style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', textDecoration: 'none', letterSpacing: '0.03em' }}
                    >
                      Future Spec Homes in Driggs, Idaho
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="pc pc-form-panel">
              <InfoPacketForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
