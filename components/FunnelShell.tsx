import Link from 'next/link'
import Image from 'next/image'

/** Slim header and footer for the Powder Chalet funnel: no menu, so buyers stay on the page. */
export function FunnelHeader() {
  return (
    <header className="pc-header">
      <Link href="/" aria-label="Grand Teton Builders home">
        <Image src="/gtb-logo-light.png" alt="Grand Teton Builders" width={196} height={70} priority />
      </Link>
      <a href="tel:+12082623669">(208) 262-3669</a>
    </header>
  )
}

export function FunnelFooter() {
  return (
    <footer className="pc-footer">
      <p>
        The Powder Chalet is under construction. Renderings are artist&rsquo;s illustrations;
        furniture, decor and landscaping shown are not included unless stated in a purchase
        agreement. Sizes are approximate, and specifications and completion date may change.
      </p>
      <p>
        &copy; {new Date().getFullYear()} Grand Teton Builders LLC, Driggs, Idaho{' '}
        <Link href="/privacy-policy">Privacy Policy</Link>{' '}
        <Link href="/terms-of-service">Terms of Service</Link>
      </p>
    </footer>
  )
}
