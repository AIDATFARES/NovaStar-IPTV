import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that match how this website really works (no customer
 * accounts, no tracking cookies, no payments on the site; forms only prepare a
 * WhatsApp message). Bracketed placeholders mark details the operator still
 * has to supply. Have them reviewed, ideally by a lawyer; while
 * `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-11-29';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“NovaStar IPTV”, “we”, “us”)` : 'NovaStar IPTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what} — to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'NovaStar IPTV | Terms of Service: Orders, Screens & Fair Use',
    metaDescription: 'NovaStar IPTV terms of service in plain language: how orders and activation work, screen limits, household-only use, refunds and support, explained before you buy.',
    description: 'The rules that apply when you use this website or purchase a NovaStar IPTV plan.',
    sections: [
      { h: '1. Who these terms cover', p: [`These terms apply to every visit to ${domain} and to every subscription provided by ${operator}. By placing an order you agree to them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. The service', p: ['NovaStar IPTV provides access to a television service delivered over the internet. When your order is confirmed, we send login details that you enter in a compatible player app published by a third party. We do not develop, sell or control those apps.', 'The available channels and on-demand titles change over time. If one channel matters a lot to you, confirm it with [the team](/contact/) before paying, or request a [free trial](/free-trial/).'] },
      { h: '3. Orders and payment', p: ['You order by messaging us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. No payment is ever taken on this website.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team gives you the available payment methods in the chat when you order.'] },
      { h: '4. Screens and use at home', p: ['Every plan allows a fixed number of screens to stream at the same time. You may install the player on extra devices, but only that number can play together.', 'Your login is for your own household. Sharing it outside the home, reselling it or posting it publicly is not permitted, and lines used in that way may be suspended. Reselling is only allowed through the official [reseller program](/reseller/).'] },
      { h: '5. Acceptable use', p: ['You agree not to use the service for anything unlawful, not to disrupt it, not to record or redistribute streams and not to bypass its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We aim to keep the service running smoothly, but what you see also depends on factors outside our control, including your internet connection, your device and third-party apps. Uninterrupted access cannot be guaranteed.'] },
      { h: '8. Copyright', p: ['We respect the rights of content owners. Our [DMCA & Copyright Policy](/dmca/) explains how to report a concern.'] },
      { h: '9. Limitation of liability', p: ['To the extent the law permits, NovaStar IPTV is not responsible for indirect or consequential losses connected with use of the service. Nothing in these terms limits your statutory consumer rights.'] },
      { h: '10. Changes', p: ['We may update these terms from time to time. The date at the top of this page shows which version applies.'] },
      { h: '11. Applicable law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Applicable law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms? Contact us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'NovaStar IPTV | Privacy Policy: What We Keep and Why',
    metaDescription: 'NovaStar IPTV privacy policy: no accounts and no tracking cookies, forms that simply open WhatsApp, the few subscription details we keep and how to exercise your rights.',
    description: 'What this website and the NovaStar IPTV team collect, why we collect it and the choices you have.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy explains how ${operator} handles personal data when you visit ${domain} or contact us. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. Data collected by the website', p: ['The website has no customer accounts and does not save what you type into its forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms work inside your browser and open WhatsApp with a prepared message. Nothing is sent until you press send in WhatsApp.', 'Our hosting provider may process standard technical information, such as your IP address, browser type and the pages you visit, to deliver the site securely.'] },
      { h: '3. Cookies and local storage', p: ['We use no advertising or analytics cookies. The site stores a single session flag in your browser so the WhatsApp tip stays hidden after you close it. If this ever changes, we will update this policy and ask for consent where required.'] },
      { h: '4. WhatsApp conversations', p: ['When you message us on WhatsApp we see your number, profile name and messages, and we use them to reply, process your order and provide support. WhatsApp is operated by WhatsApp LLC / Meta, whose own privacy policy covers how messages are handled.'] },
      { h: '5. Subscription details', p: ['To manage your subscription we keep only what is necessary: your contact number, your plan, its start and end dates and, for MAG boxes, the device MAC address.'] },
      { h: '6. How long we keep data', p: ['Subscription and support records are retained only as long as the service and our legal obligations require, then deleted.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. It is shared only with providers needed to operate the service, or where the law requires it.'] },
      { h: '8. Your rights', p: [`To access, correct or erase your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, you may have additional rights.`] },
      { h: '9. Updates', p: ['We may revise this policy. The “last updated” date at the top shows which version is current.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'NovaStar IPTV | Refund Policy: 5-Day Technical Guarantee',
    metaDescription: 'NovaStar IPTV refund policy: report a technical fault within 5 days of purchase and, if support cannot resolve it, request a refund. Every step and condition explained.',
    description: 'When a NovaStar IPTV subscription qualifies for a refund and how to request one.',
    sections: [
      { h: '1. Before you pay', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or particular channels before you pay. A [free trial](/free-trial/) is available on request and avoids most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault prevents you from using the service after activation, let the team know within ${facts.refundWindowDays} days of purchase. If we cannot resolve it within that time, you may request a refund.` : 'The refund period is confirmed to you in writing at the time of ordering.', 'To request a refund, message us on [WhatsApp](/contact/) with your order details and a short description of the problem.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support cannot resolve. They generally do not apply when the cause is an internet connection below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try to fix it first', p: ['Most issues, such as [login errors](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/stop-iptv-buffering/), are sorted out quickly. Please give the team a chance to help before a refund is processed.'] },
      { h: '5. How the money is returned', p: ['Approved refunds are returned through the original payment method where possible. Timing depends on that method.'] },
      { h: '6. Your legal rights', p: ['Nothing in this policy limits the rights consumer protection law gives you.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'NovaStar IPTV | DMCA & Copyright Policy: Notices & Replies',
    metaDescription: 'NovaStar IPTV DMCA and copyright policy: how rights holders submit a notice, what it must contain, how counter-notices work and how repeat infringers are handled.',
    description: 'How rights holders can raise a copyright concern with NovaStar IPTV, and how counter-notices are handled.',
    sections: [
      { h: '1. Our approach', p: ['NovaStar IPTV respects the rights of content owners and expects customers to do the same. We review every copyright notice and act on valid ones, which may include removing or disabling access to the material concerned.'] },
      { h: '2. Submitting a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. Please include:`], list: ['A physical or electronic signature of the rights holder or someone authorised to act for them', 'Identification of the copyrighted work said to be infringed', 'A description of the material or channel involved, precise enough for us to locate it', 'Your full name, postal address, telephone number and email address', 'A good-faith statement that the use has not been authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the information is accurate and that you are authorised to act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was removed by mistake, you may send a counter-notice containing your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the appropriate court.'] },
      { h: '4. Repeat infringers', p: ['We may suspend or terminate the subscriptions of users who infringe copyright repeatedly.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this website belong to their respective owners and are used only to describe [compatibility](/devices/). Their mention does not imply endorsement.'] },
    ],
  },
};
