import Link from 'next/link';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { footerNav } from '@/data/navigation';
import { whatsappMessages } from '@/config/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-help">
          <div>
            <p className="footer-help__title">Questions before you pick a plan?</p>
            <p>Tell us which screen you watch on and the channels that matter to you. A real person on the team replies on WhatsApp, whatever the hour.</p>
          </div>
          <WhatsAppButton message={whatsappMessages.footer}>Chat on WhatsApp</WhatsAppButton>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              <Link href="/">NovaStar IPTV</Link> brings <Link href="/channels/">50,000+ live channels</Link> and a 200,000+ title on-demand library to the TVs, sticks and phones you already own, in 4K and Full HD. <Link href="/pricing/">Plans begin at $35</Link>, and the <Link href="/support/">support team</Link> is reachable day and night.
            </p>
            <ul className="footer-region" aria-label="Regions served">
              <li>USA</li>
              <li>Canada</li>
              <li>Europe</li>
            </ul>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={`${col.title} links`}>
              <p className="footer-col__title">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-word" aria-hidden="true">Nova<span>Star</span></p>
        <div className="footer-bottom">
          <p>© {year} NovaStar IPTV. All rights reserved.</p>
          <p>Device, app and channel names belong to their respective owners and appear here only to describe compatibility.</p>
        </div>
      </div>
    </footer>
  );
}
