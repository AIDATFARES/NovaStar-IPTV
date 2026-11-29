'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Four-point star inside a tilted orbit (same drawing as public/brand/novastar-mark.svg, built by scripts/generate-assets.mjs). */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="nv-logo__mark">
      <defs>
        <linearGradient id="nv-mark-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d9ff8a" />
          <stop offset="0.5" stopColor="#b8f53b" />
          <stop offset="1" stopColor="#22c58b" />
        </linearGradient>
        <linearGradient id="nv-mark-o" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#22c58b" stopOpacity="0.2" />
          <stop offset="1" stopColor="#b8f53b" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="32" rx="27" ry="10.5" transform="rotate(-24 32 32)" fill="none" stroke="url(#nv-mark-o)" strokeWidth="3.2" />
      <path d="M32 9 C33.6 25 39 30.4 55 32 C39 33.6 33.6 39 32 55 C30.4 39 25 33.6 9 32 C25 30.4 30.4 25 32 9Z" fill="url(#nv-mark-g)" />
      <circle cx="56.2" cy="21.4" r="3.6" fill="#b8f53b" />
    </svg>
  );
}

/** NovaStar IPTV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="nv-logo" aria-label="NovaStar IPTV — home" onClick={onClick}>
      <LogoMark />
      <span className="nv-logo__text">
        <span className="nv-logo__name">Nova<span>Star</span></span>
        <span className="nv-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}
