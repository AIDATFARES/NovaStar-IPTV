/**
 * Site navigation. An item with `children` turns into a dropdown on desktop
 * (and a flat list of links inside the mobile menu).
 */
export const mainNav = [
  { href: '/', label: 'Home' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/features/', label: 'Features' },
  { href: '/channels/', label: 'Channels' },
  { href: '/installation/', label: 'Setup Guides' },
  { href: '/reseller/', label: 'Reseller' },
  {
    label: 'Support',
    href: '/support/',
    children: [
      { href: '/support/', label: 'Help centre', text: 'Answers for installs, logins and playback' },
      { href: '/faq/', label: 'FAQ', text: 'Quick answers before ordering' },
      { href: '/devices/', label: 'Devices', text: 'Screens that run NovaStar IPTV' },
      { href: '/blog/', label: 'Blog', text: 'Long-form IPTV guides' },
      { href: '/contact/', label: 'Contact', text: 'Talk to the team any time' },
    ],
  },
];

/** Extra links that only appear in the mobile menu. */
export const mobileExtraNav = [
  { href: '/free-trial/', label: 'Free trial' },
  { href: '/about-us/', label: 'About us' },
];

export const footerNav = [
  {
    title: 'Service',
    links: [
      { href: '/pricing/', label: 'Plans & pricing' },
      { href: '/free-trial/', label: 'Free trial' },
      { href: '/features/', label: 'Features' },
      { href: '/channels/', label: 'Channel line-up' },
      { href: '/devices/', label: 'Devices' },
      { href: '/order/', label: 'Order online' },
    ],
  },
  {
    title: 'Install',
    links: [
      { href: '/installation/firestick/', label: 'Fire TV Stick' },
      { href: '/installation/samsung-tv/', label: 'Samsung TV' },
      { href: '/installation/lg-tv/', label: 'LG TV' },
      { href: '/installation/apple-tv/', label: 'Apple TV' },
      { href: '/installation/mag/', label: 'MAG box' },
      { href: '/installation/', label: 'Every setup guide' },
    ],
  },
  {
    title: 'Help',
    links: [
      { href: '/support/', label: 'Help centre' },
      { href: '/faq/', label: 'FAQ' },
      { href: '/blog/', label: 'Blog' },
      { href: '/contact/', label: 'Contact' },
      { href: '/reseller/', label: 'Reseller program' },
      { href: '/about-us/', label: 'About NovaStar IPTV' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/terms-of-service/', label: 'Terms of Service' },
      { href: '/privacy-policy/', label: 'Privacy Policy' },
      { href: '/refund-policy/', label: 'Refund Policy' },
      { href: '/dmca/', label: 'DMCA' },
    ],
  },
];
