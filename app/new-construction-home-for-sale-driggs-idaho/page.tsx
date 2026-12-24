import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import SchemaOrg from '@/components/SchemaOrg'
import FloorPlan from '@/components/FloorPlan'
import InfoPacketForm from '@/components/InfoPacketForm'
import '../powder-chalet-info-packet/funnel.css'
import './listing.css'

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

const figures = [
  { label: 'Bedrooms', value: '4' },
  { label: 'Bathrooms', value: '2.5' },
  { label: 'Square feet', value: '2,270' },
  { label: 'Acre corner lot', value: '0.33' },
  { label: 'Expected finish', value: 'Spring 2027' },
]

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

const interiors = [
  {
    src: '/powder-chalet/fireplace.jpg',
    alt: 'Rendering of the great room fireplace with a timber mantel and bench, set between two windows',
    caption: 'Great room fireplace',
  },
  {
    src: '/powder-chalet/primary-bath.jpg',
    alt: 'Rendering of the primary bath with a freestanding soaking tub and glass walk-in shower',
    caption: 'Primary bath',
  },
  {
    src: '/powder-chalet/pantry.jpg',
    alt: 'Rendering looking from the walk-in pantry into the kitchen',
    caption: 'Walk-in pantry',
  },
  {
    src: '/powder-chalet/mudroom.jpg',
    alt: 'Rendering of the laundry and mudroom with a bench, hooks and utility sink',
    caption: 'Laundry and mudroom',
  },
]

const progress = [
  {
    src: '/powder-chalet/progress-sunset-december-2026.jpg',
    alt: 'The Powder Chalet under construction in the snow at sunset, seen from the garage side',
    caption: 'Sunset on site, December 15, 2026',
  },
  {
    src: '/powder-chalet/progress-fireplace-december-2026.jpg',
    alt: 'Framed great room with the fireplace wall built between two windows',
    caption: 'Fireplace wall in the great room, December 17, 2026',
  },
  {
    src: '/powder-chalet/progress-kitchen-december-2026.jpg',
    alt: 'Framed kitchen under the vaulted ceiling, with exposed beams and black-framed windows',
    caption: 'Kitchen and vaulted ceiling, December 17, 2026',
  },
  {
    src: '/powder-chalet/progress-patio-november-2026.jpg',
    alt: 'Aerial view of the patio side of the home under construction, with mountains behind it',
    caption: 'Patio side, November 25, 2026',
  },
  {
    src: '/powder-chalet/progress-november-2026.jpg',
    alt: 'Aerial view of the front and patio of the home under construction',
    caption: 'Front and patio from above, November 25, 2026',
  },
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

      <main className="hl">
        {/* HERO */}
        <div className="hl-photo">
          <Image
            src="/powder-chalet-driggs-idaho-front-elevation-teton-backdrop-16-9.png"
            alt="Rendering of The Powder Chalet at sunset with the Tetons behind it"
            fill
            sizes="100vw"
            priority
          />
        </div>
        <section className="hl-open" aria-label="The Powder Chalet">
          <div className="hl-open-top">
            <h1>
              The Powder Chalet <span>A four-season <em>mountain-modern</em> retreat in Driggs, Idaho</span>
            </h1>
            <div>
              <p className="hl-lead">
                A new home at 1230 Wind River Trail, all on one level, with an
                oversized two-car garage and the hot tub included. Now under construction.
              </p>
              <div className="hl-actions">
                <a href="#inquiry" className="hl-btn">Get the Info Packet</a>
                <a href="#floor-plan" className="hl-btn hl-btn-line">See the Floor Plan</a>
              </div>
            </div>
          </div>
          <dl className="hl-figures">
            {figures.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* DESCRIPTION */}
        <section className="hl-about" aria-labelledby="description-heading">
          <div className="home-about">
            <div>
              <h2 id="description-heading">
                A New 4-Bedroom Mountain Modern Home Built for Teton Valley Living
              </h2>
              <div className="home-about-copy">
              <p>
                Welcome to The Powder Chalet at 1230 Wind River Trail &mdash; a new
                4-bedroom mountain modern home designed for comfortable year-round
                living in Driggs, Idaho. Sited on a 0.33-acre corner lot with Teton
                views, the home features cedar-toned LP SmartSide siding, black
                board-and-batten accents, stone veneer,
                black-framed windows, and a low-profile roofline that creates a
                refined Teton Valley look &mdash; both contemporary and rooted in
                its mountain setting.
              </p>
              <p>
                Inside, the floor plan centers around a vaulted great room with exposed Douglas
                fir beams and a three-sided electric fireplace, open to the dining area and
                kitchen. The kitchen includes an 8.5 ft island, two-tone slim Shaker cabinetry,
                quartz countertops, and a walk-in pantry, and a three-panel glass slider
                connects the living space to the rear patio.
              </p>
              <p>
                The private primary suite includes a walk-in closet and a spa-style bath with a
                freestanding soaking tub, rain shower, and dual vanity. Two additional bedrooms sit in a separate wing of
                the home, creating practical separation for family or guests. The fourth
                bedroom includes a closet and is designed as a flexible office/bedroom
                space, making it ideal for remote work, guest use, a bunk room, hobby room,
                or additional sleeping space.
              </p>
              <p>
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
              <div className="hl-about-pair">
                <Image
                  src="/powder-chalet-driggs-idaho-home-for-sale-rear-patio-hot-tub-rendering-4-3.png"
                  alt="Rendering of the rear patio with the hot tub, outdoor dining and glass slider"
                  width={1448}
                  height={1086}
                  sizes="320px"
                  loading="lazy"
                />
                <Image
                  src="/powder-chalet-driggs-idaho-home-for-sale-front-exterior-garage-rendering-4-3.png"
                  alt="Rendering of the front of the home from the driveway and two-car garage"
                  width={1448}
                  height={1086}
                  sizes="320px"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* INSIDE */}
        <section className="hl-inside" aria-labelledby="inside-heading">
          <div className="hl-inside-inner">
            <Image
              src="/powder-chalet/kitchen.jpg"
              alt="Rendering of the kitchen with Douglas fir beams, a wood range hood, black pendants and champagne bronze faucet"
              width={1199}
              height={1312}
              sizes="(max-width: 900px) 100vw, 50vw"
              loading="lazy"
            />
            <div>
              <h2 id="inside-heading">Warm Inside, Mountain Outside</h2>
              <p className="hl-lead">
                Douglas fir beams run across the vaulted ceiling, and an 8.5 ft island gives
                everyone a place to gather. A three-sided fireplace with a timber mantel warms
                the great room.
              </p>
              <div className="hl-actions">
                <a href="#inquiry" className="hl-btn">Get the Info Packet</a>
              </div>
            </div>
          </div>
          <div className="hl-gallery hl-rooms">
            {interiors.map(({ src, alt, caption }) => (
              <figure key={src}>
                <Image src={src} alt={alt} width={1200} height={960} sizes="(max-width: 640px) 100vw, 50vw" loading="lazy" />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="hl-note">Interior images are renderings. Furniture and decor are not included.</p>
        </section>

        {/* FLOOR PLAN */}
        <section id="floor-plan" aria-labelledby="floor-plan-heading">
          <h2 id="floor-plan-heading">Single-Level Living, Room by Room</h2>
          <p className="hl-lead">
            Everything is on one level, with the primary suite set apart from the two
            guest bedrooms.
          </p>
          <FloorPlan />
          <p style={{ fontSize: 14, color: 'var(--slate)' }}>
            Simplified for illustration. Room sizes are approximate and may change.
          </p>
        </section>

        {/* RENDERINGS GALLERY */}
        <section className="hl-soft" aria-labelledby="renderings-heading">
          <h2 id="renderings-heading">The Powder Chalet in Detail</h2>
          <p className="hl-lead">
            Architectural renderings. Furniture, decor and landscaping shown are illustrative
            and not included.
          </p>
          <div className="hl-gallery">
            {renderings.map(({ src, alt, caption }) => (
              <figure key={src}>
                <Image
                  src={src}
                  alt={alt}
                  width={1448}
                  height={1086}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  loading="lazy"
                />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* CONSTRUCTION PROGRESS */}
        <section id="progress" aria-labelledby="progress-heading">
          <h2 id="progress-heading">Under Construction Now</h2>
          <p className="hl-lead">
            Real photos from the site. Framing and windows are in, and completion is anticipated in
            spring 2027.
          </p>
          <div className="hl-gallery hl-progress">
            {progress.map(({ src, alt, caption }, i) => (
              <figure key={src}>
                <Image
                  src={src}
                  alt={alt}
                  width={i === 0 ? 2000 : 1500}
                  height={1125}
                  sizes={i === 0 ? '100vw' : '(max-width: 640px) 100vw, 50vw'}
                  loading="lazy"
                />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* PROPERTY DETAILS */}
        <section id="details" aria-labelledby="property-overview-heading">
          <h2 id="property-overview-heading">Property Details</h2>
          <dl className="hl-specs">
            {specs.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* FEATURES */}
        <section className="hl-soft" aria-labelledby="features-heading">
          <h2 id="features-heading">What&rsquo;s Included at The Powder Chalet</h2>
          <ul className="hl-features">
            {features.map((feat) => <li key={feat}>{feat}</li>)}
          </ul>
        </section>

        {/* WHY DRIGGS */}
        <section aria-labelledby="driggs-heading">
          <h2 id="driggs-heading">Why Buyers Choose Driggs, Idaho</h2>
          <div className="hl-why">
            {whyDriggs.map(({ title, desc }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="hl-soft" aria-labelledby="faq-heading">
          <h2 id="faq-heading">Frequently Asked Questions</h2>
          <div className="hl-faq">
            {faqs.map(({ q, a }, i) => (
              <details key={q} name="powder-chalet-faq" open={i === 0}>
                <summary>
                  <h3>{q}</h3>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* INQUIRY */}
        <section id="inquiry" aria-labelledby="inquiry-heading">
          <div className="hl-ask">
            <div>
              <h2 id="inquiry-heading">Get the Powder Chalet Info Packet</h2>
              <p className="hl-lead">
                Price, floor plan, renderings and finishes, all in one place. Tell us
                where to send it, or call to talk with the builder.
              </p>
              <address>
                <a href="tel:+12082623669">(208) 262-3669</a>
                <a href="mailto:Hello@grandtetonbuilders.com">Hello@grandtetonbuilders.com</a>
                <span>1230 Wind River Trail, Driggs, Idaho</span>
              </address>
              <ul>
                <li><Link href="/projects">View All Projects</Link></li>
                <li><Link href="/custom-home-builders-driggs-idaho">Build a Custom Home in Driggs, Idaho</Link></li>
                <li><Link href="/spec-homes-driggs-idaho">Future Spec Homes in Driggs, Idaho</Link></li>
              </ul>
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
