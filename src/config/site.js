/**
 * NovaStar IPTV: the one place where business details live.
 *
 * Every claim the website makes about the service is read from this file
 * (prices live in ./pricing.js). Anything set to `null` has not been
 * confirmed yet, and the pages simply leave it out. Never fill a value with a guess.
 */

export const site = {
  name: 'NovaStar IPTV',
  shortName: 'NovaStar',
  /** Spellings people type into search engines (structured data, Google site name). */
  alternateNames: ['Nova Star IPTV', 'NovaStar', 'Nova Star TV', 'novastariptv.pro'],
  /** Date of the last real content change; used as the sitemap lastmod. */
  contentUpdated: '2026-11-29',
  /**
   * Webmaster verification codes. Paste only the value of content="…":
   *  - google: Search Console → HTML tag method
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** The www host is canonical. Do not mix it with the bare domain anywhere. */
  url: 'https://www.novastariptv.pro',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'A brighter night of live TV, films and series, in up to 4K.',
  description:
    'NovaStar IPTV streams 50,000+ live channels and 200,000+ movies and series in 4K and Full HD across the USA, Canada and Europe, with a TV guide, up to 3 screens and 24/7 WhatsApp support.',
  ogImage: '/og/novastar-share.png',
  themeColor: '#0b0c0f',

  contact: {
    whatsappE164: '+213552069874',
    whatsappDigits: '213552069874',
    email: null, // add a real support inbox once one exists
  },

  social: [], // genuine profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed facts about the service. `null` = not confirmed, so it stays hidden.
 * Never replace a null with an estimate.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // arranged over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Ready-written WhatsApp messages, one per context. */
export const whatsappMessages = {
  general: 'Hello NovaStar IPTV, I would like some information about the service.',
  header: 'Hi NovaStar IPTV, I have a quick question before ordering.',
  support: 'Hi NovaStar IPTV, I need a hand with my setup, please.',
  help: (topic) => `Hi NovaStar IPTV, I went through "${topic}" in the help centre but I am still stuck.`,
  installation: (device) => `Hi NovaStar IPTV, could you help me install the service on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hello NovaStar IPTV, I would like the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''}. How do we continue?`,
  planPrice: (planLabel, devices, price) =>
    `Hello NovaStar IPTV, I would like the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''} for ${price}. How do we continue?`,
  channels: 'Hi NovaStar IPTV, could you check whether some channels I follow are in your line-up?',
  category: (name) => `Hi NovaStar IPTV, I would like to know more about your ${name} section.`,
  freeTrial: 'Hello NovaStar IPTV, I would like to test the service with a free trial.',
  reseller: (credits, price) =>
    credits
      ? `Hi NovaStar IPTV, I am interested in the ${credits}-credit reseller package (${price}).`
      : 'Hi NovaStar IPTV, could you send me the details of your reseller program?',
  resellerDemo: 'Hi NovaStar IPTV, is it possible to see the reseller panel before I buy credits?',
  footer: 'Hello NovaStar IPTV, I have a question for the team.',
};
