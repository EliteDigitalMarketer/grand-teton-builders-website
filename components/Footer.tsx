import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  // Shared style for the small legal links (Privacy Policy, Terms of Service)
  // — matches the muted, low-emphasis treatment in the footer bottom row.
  const legalLinkStyle = {
    fontSize: 11,
    color: 'rgba(231,224,210,0.4)',
    textDecoration: 'none',
    letterSpacing: '0.06em',
  }

  return (
    <footer aria-label="Site footer">
      <div className="footer-grid">
        {/* Brand column */}
        <div>
          <Image
            src="/gtb-logo-light.png"
            alt="Grand Teton Builders"
            width={224}
            height={80}
            className="footer-brand-logo"
          />
          <p className="footer-brand-desc">
            Grand Teton Builders creates refined mountain homes in Driggs, Idaho
            and throughout Teton Valley &mdash; blending timeless architecture, durable
            materials, and thoughtful design for the way people live in the
            mountains.
          </p>
          <p className="footer-service-area">
            Serving Driggs, Victor, Tetonia, Alta &amp; Teton Valley, Idaho
          </p>
        </div>

        {/* Current Homes */}
        <div>
          <p className="footer-col-title">Current Homes</p>
          <ul className="footer-links">
            <li>
              <Link href="/new-construction-home-for-sale-driggs-idaho">
                The Powder Chalet &mdash; Driggs, ID
              </Link>
            </li>
            <li>
              <Link href="/new-construction-home-for-sale-santa-fe-new-mexico">
                6 High Desert Vista &mdash; Santa Fe, NM
              </Link>
            </li>
            <li>
              <Link href="/projects">
                View All Projects
              </Link>
            </li>
            <li>
              <Link href="/contact">
                Schedule a Private Showing
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <p className="footer-col-title">Services</p>
          <ul className="footer-links">
            <li><Link href="/custom-home-builders-driggs-idaho">Custom Home Builders in Driggs</Link></li>
            <li><Link href="/luxury-homes-teton-valley">Luxury Homes in Teton Valley</Link></li>
            <li><Link href="/spec-homes-driggs-idaho">Spec Homes in Driggs, Idaho</Link></li>
            <li><Link href="/build-process">Our Build Process</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <p className="footer-col-title">Company</p>
          <ul className="footer-links">
            <li><Link href="/about">About Grand Teton Builders</Link></li>
            <li><Link href="/projects">Projects</Link></li>
            <li><Link href="/blog">Mountain Home Blog</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
            <li><Link href="/apply-to-work-with-us">Trades: Apply to Work With Us</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
          <p className="footer-copy">
            &copy; {currentYear} Grand Teton Builders LLC &middot; Driggs, Idaho
            &middot; All rights reserved
          </p>
          <Link href="/privacy-policy" style={legalLinkStyle}>
            Privacy Policy
          </Link>
          <Link href="/terms-of-service" style={legalLinkStyle}>
            Terms of Service
          </Link>
        </div>
        <p className="footer-tagline">&ldquo;Built for Generations. Inspired by Nature.&rdquo;</p>
      </div>
    </footer>
  )
}
