import type { Metadata } from 'next'
import Image from 'next/image'
import FloorPlan from '@/components/FloorPlan'
import PrintButton from '@/components/PrintButton'
import VisitCalendar from '@/components/VisitCalendar'
import { FunnelFooter, FunnelHeader } from '@/components/FunnelShell'
import '../funnel.css'

export const metadata: Metadata = {
  title: 'Your Powder Chalet Info Packet',
  description: 'Renderings, finishes and full specifications for The Powder Chalet in Driggs, Idaho.',
  alternates: { canonical: '/powder-chalet-info-packet/thank-you' },
  // Reached only after sign-up, so keep it out of search results
  robots: { index: false, follow: false },
}

const PRICE = '$2,249,000'

const glance = [
  ['Address', '1230 Wind River Trail, Driggs, Idaho 83422'],
  ['Neighborhood', 'Shoshoni Plains'],
  ['Price', PRICE],
  ['Living area', '2,270 sq ft, single level'],
  ['Bedrooms', '4, including a vaulted office/flex room with closet'],
  ['Bathrooms', '2 full, 1 half'],
  ['Lot', '0.33 acre corner lot'],
  ['Garage', 'Attached two-car, 680 sq ft, 9 ft tall door'],
  ['Patio', '240 sq ft covered, plus 360 sq ft uncovered'],
  ['Rentals', 'Short-term rentals permitted'],
  ['Status', 'Under construction, anticipated completion spring 2027'],
]

const rooms = [
  {
    img: 'fireplace',
    alt: 'Rendering of the great room fireplace with timber mantel and bench',
    title: 'Great room',
    text: 'Vaulted ceilings with exposed Douglas fir beams, centered on a three-sided electric fireplace.',
    items: ['Custom timber mantel and bench', 'Plaster fireplace surround', 'Three-panel glass slider to the patio', 'Wide-plank LVP flooring'],
  },
  {
    img: 'kitchen',
    alt: 'Rendering of the kitchen with a large island and black pendants',
    title: 'Kitchen',
    text: 'Open to the great room, with an 8.5 ft island for cooking and gathering.',
    items: ['Two-tone slim Shaker cabinetry', 'Quartz countertops', '33-inch Ruvati workstation sink', 'Custom wood range hood'],
  },
  {
    img: 'pantry',
    alt: 'Rendering looking from the walk-in pantry into the kitchen',
    title: 'Walk-in pantry',
    text: 'Right off the kitchen, so small appliances and groceries stay out of sight.',
    items: ['Cabinetry and open shelving', 'Counter work space', 'Outlets for small appliances'],
  },
  {
    img: 'primary-bath',
    alt: 'Rendering of the primary bath with freestanding tub and glass shower',
    title: 'Primary suite',
    text: 'A private suite with a spa-style bath and a spacious walk-in closet.',
    items: ['67-inch freestanding soaking tub', 'Ceiling-mounted rain shower and hand shower', 'Dual vanity', 'Large-format designer tile'],
  },
  {
    img: 'mudroom',
    alt: 'Rendering of the laundry and mudroom with bench and hooks',
    title: 'Laundry and mudroom',
    text: 'A dedicated place to drop skis, boots and wet layers.',
    items: ['Utility sink', 'Cabinets and counter space', 'Hooks and gear storage', 'Separate lockable owner’s closet in the home'],
  },
]

const built = [
  ['Windows', 'Andersen 100 Series, black, with Low-E SmartSun HeatLock glass'],
  ['Insulation', 'Spray foam'],
  ['Heating and cooling', 'High-efficiency electric heat pump'],
  ['Fresh air', 'Whole-home energy recovery ventilator (ERV)'],
  ['Hot water', 'Dual electric water heaters'],
  ['Siding', 'LP SmartSide in warm cedar tones with black board-and-batten accents'],
  ['Stone and metal', 'Stone veneer accents and black metal wainscot'],
  ['Porch ceilings', 'Tongue-and-groove wood, front and rear'],
  ['Utilities', 'City water and sewer'],
]

export default function ThankYouPage() {
  return (
    <div className="pc pc-packet">
      <FunnelHeader />
      <main>
        <div className="pc-ty">
          <div className="pc-ty-copy">
            <h1>Your Powder Chalet Info Packet</h1>
            <p>
              Thank you. Everything is on this page, and we&rsquo;re emailing you a link so you can
              come back to it.
            </p>
            <div className="pc-actions">
              <a href="#schedule" className="pc-btn">Schedule a Visit</a>
              <PrintButton />
            </div>
          </div>
          <div className="pc-ty-img">
            <Image
              src="/powder-chalet/front-porch.jpg"
              alt="Rendering of the front porch with stone and wood siding"
              fill
              priority
              sizes="(max-width: 960px) 100vw, 55vw"
            />
          </div>
        </div>

        <div className="pc-band pc-glance">
          <h2>The home at a glance</h2>
          <dl className="pc-specs">
            {glance.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="pc-band pc-plan-band">
          <h2>Floor plan</h2>
          <p>
            Everything is on one level, with the primary suite set apart from the two guest
            bedrooms.
          </p>
          <FloorPlan />
          <p className="pc-fine">Simplified for illustration. Room sizes are approximate and may change.</p>
        </div>

        <div className="pc-rooms">
          {rooms.map((room) => (
            <div className="pc-room" key={room.img}>
              <div className="pc-room-img">
                <Image src={`/powder-chalet/${room.img}.jpg`} alt={room.alt} fill sizes="(max-width: 760px) 100vw, 50vw" />
              </div>
              <div className="pc-room-copy">
                <h2>{room.title}</h2>
                <p>{room.text}</p>
                <ul>
                  {room.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="pc-out">
          <div className="pc-out-img">
            <Image
              src="/powder-chalet/rear-patio.jpg"
              alt="Rendering of the covered patio, outdoor dining area and hot tub"
              fill
              sizes="100vw"
            />
          </div>
          <div className="pc-band pc-out-copy">
            <div>
              <h2>Outside and in the garage</h2>
              <p>
                The living space opens to 240 sq ft of covered patio for bad
                weather, plus 360 sq ft of uncovered patio with room for the hot tub, which is included.
                The garage door is 9 ft tall, planned with lifted trucks, vans and roof racks in mind.
              </p>
            </div>
            <div>
              <h2>Around Driggs</h2>
              <p>
                The home is close to Ski Hill Road and the Grand Targhee ski shuttle, with skiing,
                hiking, mountain biking and fly fishing through the year. Short-term rentals are
                permitted.
              </p>
            </div>
          </div>
        </div>

        <div className="pc-band">
          <h2>How it&rsquo;s built</h2>
          <dl className="pc-specs">
            {built.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className="pc-note">
            Furniture and decor are not included. Ask us for the current list of appliances and
            finish selections.
          </p>
        </div>

        <div className="pc-band pc-schedule" id="schedule">
          <div>
            <h2>Schedule a visit</h2>
            <p>
              Pick a time to walk the site with the builder. The home is under construction, so
              every visit is accompanied.
            </p>
          </div>
          <VisitCalendar />
        </div>

        <div className="pc-now">
          <div className="pc-now-img">
            <Image
              src="/powder-chalet/progress-sunset-december-2026.jpg"
              alt="The Powder Chalet under construction in the snow at sunset on December 15, 2026"
              fill
              sizes="(max-width: 960px) 100vw, 60vw"
            />
          </div>
          <div className="pc-now-copy">
            <h2>Questions first?</h2>
            <p>
              Call or email the builder about finishes, timing or anything in the packet. The photo shows progress on December 15, 2026.
            </p>
            <a href="tel:+12082623669" className="pc-btn">Call (208) 262-3669</a>
            <p>
              Or email <a href="mailto:Hello@grandtetonbuilders.com">Hello@grandtetonbuilders.com</a>
            </p>
          </div>
        </div>
      </main>
      <FunnelFooter />
    </div>
  )
}
