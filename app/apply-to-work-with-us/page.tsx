import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import SchemaOrg from '@/components/SchemaOrg'
import TradesApplicationForm from '@/components/TradesApplicationForm'
import './apply.css'

const PAGE_URL = 'https://grand-teton-builders.vercel.app/apply-to-work-with-us'

export const metadata: Metadata = {
  title: 'Trades: Apply to Work With Grand Teton Builders',
  description:
    'Subcontractors and vendors across Eastern Idaho and Teton Valley — apply to get on the Grand Teton Builders bid list. Have your W-9, liability COI and workers’ comp ready.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Trades: Apply to Work With Grand Teton Builders',
    description:
      'Subcontractors and vendors across Eastern Idaho and Teton Valley — apply to get on the Grand Teton Builders bid list.',
    url: PAGE_URL,
  },
}

const pageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Trades: Apply to Work With Grand Teton Builders',
  description:
    'Subcontractor and vendor application for Grand Teton Builders LLC — Eastern Idaho and Teton Valley, Idaho.',
  url: PAGE_URL,
  publisher: {
    '@type': 'LocalBusiness',
    name: 'Grand Teton Builders LLC',
    telephone: '+1-208-262-3669',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Driggs',
      addressRegion: 'ID',
      addressCountry: 'US',
    },
  },
}

const nextSteps = [
  {
    title: 'Submit',
    desc: 'You submit the form with your W-9, COI, workers’ comp and license.',
  },
  {
    title: 'Review',
    desc: 'We review insurance, license and references within 5 business days.',
  },
  {
    title: 'Approval',
    desc: 'Qualified subs get added to our Approved Vendor list in JobTread.',
  },
  {
    title: 'Bid',
    desc: 'Bid requests and plans come to you through the JobTread vendor portal.',
  },
]

export default function ApplyToWorkWithUsPage() {
  return (
    <>
      <SchemaOrg schema={pageSchema} />
      <Nav />
      <main>
        {/* Hero */}
        <section className="hero apply-hero" aria-labelledby="apply-hero-heading">
          <div className="hero-content">
            <p className="hero-eyebrow">Trades &amp; Vendors</p>
            <h1 id="apply-hero-heading">
              Trades: Apply to Work With <em>Grand Teton Builders</em>
            </h1>
            <p>
              Subcontractors and vendors across Eastern Idaho and Teton Valley,
              Idaho. We also keep Jackson-side trades on the bench for
              partner-coordinated work.
            </p>
            <div className="hero-actions">
              <a href="#apply" className="btn-primary">
                Start Your Application
              </a>
              <a href="tel:+12082623669" className="btn-outline">
                Call (208) 262-3669
              </a>
            </div>
          </div>
        </section>

        {/* Application */}
        <section id="apply" className="apply-section" aria-labelledby="apply-heading">
          <div className="apply-inner">
            <div className="apply-intro">
              <p className="section-eyebrow">Subcontractor Application</p>
              <h2 className="section-title" id="apply-heading">
                Apply to Work with Grand Teton Builders
              </h2>
              <p className="section-sub">
                Takes about five minutes. Have your W-9, liability COI and
                workers&rsquo; comp certificate (or exemption) ready to upload.
                Fields marked * are required.
              </p>

              <div className="apply-callout">
                <p className="apply-callout-title">On a phone?</p>
                <p className="apply-callout-body">
                  Your answers save on this device as you go, so you can leave
                  to grab your W-9 or COI and come back. Attach your files last.
                  If you opened this from Facebook and it keeps reloading, tap
                  the menu and choose Open in Safari or Chrome.
                </p>
              </div>

              <div className="apply-contact">
                <p className="apply-contact-label">Questions?</p>
                <p className="apply-contact-val">
                  Call or text{' '}
                  <a href="tel:+12082623669">(208) 262-3669</a>
                </p>
                <p className="apply-contact-legal">Grand Teton Builders LLC &middot; Driggs, Idaho</p>
              </div>
            </div>

            <div className="apply-form-wrap">
              <TradesApplicationForm />
            </div>
          </div>
        </section>

        {/* What happens next */}
        <section className="process" aria-labelledby="next-heading">
          <p className="section-eyebrow">After You Apply</p>
          <h2 className="section-title" id="next-heading">
            What Happens Next
          </h2>
          <div className="process-steps">
            {nextSteps.map((step, i) => (
              <div key={step.title}>
                <div className="step-num">{String(i + 1).padStart(2, '0')}</div>
                <div className="step-title">{step.title}</div>
                <p className="step-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
