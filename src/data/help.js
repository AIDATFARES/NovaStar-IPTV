/**
 * Help centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'NovaStar IPTV | Getting Started: Ordering, Login & First Setup',
    metaDescription: 'NovaStar IPTV getting started: choose a plan, receive your Xtream, M3U or MAG login, install a player and stream 50,000+ channels in 4K from day one. 24/7 help.',
    intro: 'Everything for your first day, from picking a plan to playing the first channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How ordering works',
        body: [
          'Select your screens and plan length on the [pricing page](/pricing/), or complete the [order form](/order/). Both open WhatsApp with your choice already written, so all you do is press send.',
          'A team member replies in the chat, confirms the price and payment method, then activates your line. No charge ever happens on this website.',
        ],
      },
      {
        slug: 'what-you-receive',
        title: 'The login you receive',
        body: [
          'You receive one of three login types: an **Xtream Codes** login (server URL, username and password), an **M3U playlist link**, or a **MAG portal** address for MAG boxes.',
          'Most current players work best with Xtream Codes, because it imports the channel groups, the TV guide and the on-demand library together. Every setup guide notes which type its player expects.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Choosing a player app',
        body: [
          'NovaStar IPTV plays inside third-party player apps. The right one depends on your device, so the team recommends a player that runs smoothly on your model today.',
          'Once it is installed, follow the [guide for your device](/installation/). You can install the player on several devices; your plan sets how many stream at the same time.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Enter the details exactly as we sent them. They are case-sensitive, and a trailing space triggers an error. The first sync downloads the channel list and guide, which can take a minute or two.',
          'After that, add the channels you watch every day to favourites so they show first.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and the channels you want to test. It opens WhatsApp with everything ready to send.',
          'You receive trial access from the team in that same chat. It costs nothing, and you only choose a plan if you are happy. Our [plan guide](/blog/iptv-plan-guide/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'NovaStar IPTV | Troubleshooting: Buffering, Login & TV Guide Fixes',
    metaDescription: 'NovaStar IPTV troubleshooting: quick fixes for buffering, rejected logins, an empty TV guide, a single dead channel and apps that crash. 24/7 WhatsApp support.',
    intro: 'Quick fixes for the problems we see most often. If none of them work, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels buffer or freeze',
        body: [
          'Restart the device and the router, then try a network cable in place of Wi-Fi. Pause downloads, console updates and other streams in the house.',
          'Make sure you are within your plan’s screen limit: a phone or second TV that is still playing counts as well. The [buffering guide](/blog/stop-iptv-buffering/) goes through every check.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player rejects the login',
        body: [
          'Re-type the details by hand. Watch for capital letters, the number 0 versus the letter O, and a missing “http://” or port number in the server URL.',
          'If the error persists, send a photo of it to the [team](/contact/). We can check your line and resend the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide is empty',
        body: [
          'Guide data often appears a few minutes after the first sign-in. Look for “Update EPG” or “Refresh guide” in the player settings and run it once.',
          'Certain players load the guide only when signed in with Xtream Codes. On an M3U link? Ask us whether switching login type would help, then run “Update EPG” again afterwards.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Just one channel will not play',
        body: [
          'Try two or three other channels. If they play, the issue is limited to that one, so send us its exact name and group.',
          'If nothing plays at all, restart the player and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free up some storage. On a Firestick, lack of space is the usual cause.',
          'If it keeps crashing, reinstall the player or ask the team for another app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'NovaStar IPTV | Billing Help: Renewals, Extra Screens & Refunds',
    metaDescription: 'NovaStar IPTV billing help: renewals, adding screens and the 5-day refund window explained. Plans from $35 for 1 to 3 screens, with no automatic renewals.',
    intro: 'Renewals, upgrades, refunds and keeping your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'Plans never renew automatically, because this website stores no card details. Message the team before your plan runs out and pick the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen? Message the [team](/contact/) with your current plan and we will tell you how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refunds',
        body: [
          'When a technical fault stops you watching and support cannot fix it within 5 days of purchase, you can request a refund. The conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login safe',
        body: [
          'Your login is meant for your own household. Never publish it online or share it outside the home: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the help-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
