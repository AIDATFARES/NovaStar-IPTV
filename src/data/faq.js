export const faqCategories = [
  {
    id: 'basics',
    title: 'Getting to know NovaStar IPTV',
    items: [
      { q: 'What exactly is NovaStar IPTV?', a: 'NovaStar IPTV is television that arrives through your broadband instead of a cable socket or a dish on the wall. Live channels and an on-demand catalogue of films and series open inside a player app on your TV, streaming stick, phone or computer. A single login unlocks the lot, and every common device has its own [installation guide](/installation/).' },
      { q: 'What comes with a subscription?', a: 'Each plan includes 50,000+ live channels and 200,000+ movies and series, grouped by country and genre, streaming in 4K and Full HD, plus an electronic TV guide (EPG). The [channels page](/channels/) shows how everything is arranged.' },
      { q: 'Do I need a satellite dish, aerial or cable box?', a: 'No. NovaStar IPTV runs entirely over your home internet. A [supported device](/devices/), a player app and the login we send you are all it takes.' },
      { q: 'Is there a free trial?', a: 'Yes. Send the [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can judge the picture on your own TV and connection before spending anything.' },
      { q: 'Which regions is the service built for?', a: 'NovaStar IPTV is designed for households in the USA, Canada and Europe, with channels drawn from all over the world. Living somewhere else? [Ask the team](/contact/) first and you will get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a plan run?', a: 'You can choose 3, 6 or 12 months, each with 1, 2 or 3 screens playing at once. All prices, including what each works out to per month, are listed on the [pricing page](/pricing/).' },
      { q: 'What counts as one “screen”?', a: 'A screen is a single device playing a stream at a particular moment. Install the app on as many devices as you want; the plan decides how many may play simultaneously.' },
      { q: 'Do multi-screen plans save money?', a: 'They do. A two-screen plan costs 10% less than two separate one-screen plans of the same length, which works well for families and flatmates.' },
      { q: 'Can I add a screen or extend later on?', a: 'In most cases, yes. [Send us a message](/contact/) with your current plan and the team will explain how to add a screen or lengthen the subscription.' },
      { q: 'Does the plan renew on its own?', a: 'No. Card details are never stored on this website, so nothing renews automatically. You decide when to renew, through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and player apps',
    items: [
      { q: 'What devices are supported?', a: 'Amazon Fire TV and Fire TV Stick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG set-top boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. Each has a dedicated entry on the [devices page](/devices/).' },
      { q: 'Which player app should I install?', a: 'It depends on the device. When you order, the team suggests a player that currently runs well on your model, and the [login types article](/support/getting-started/#what-you-receive) explains what each kind of app expects.' },
      { q: 'Can I watch while travelling?', a: 'Yes. Your login works on any internet connection, at home or away, provided you stay within the number of screens in your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installation and login',
    items: [
      { q: 'How do I receive my login details?', a: 'After your order is confirmed, the team sends Xtream Codes details, an M3U playlist link or a MAG portal address in your WhatsApp conversation. The [login types article](/support/getting-started/#what-you-receive) compares the three.' },
      { q: 'Is installation difficult?', a: 'Not at all. Install a player, enter your details and let the first load finish. Each [setup guide](/installation/) takes a few minutes, and the team can walk you through it live if you prefer.' },
      { q: 'Is a TV guide included?', a: 'Yes. The electronic programme guide (EPG) is part of every plan and appears in apps that support it, showing what is on now and next. If it stays blank, work through the [empty-guide fixes](/support/troubleshooting/#empty-guide).' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How does payment work?', a: 'Send your selection from the [pricing page or the order form](/order/). The team confirms the payment options and activates your line inside the WhatsApp chat. Nothing is ever paid on this website.' },
      { q: 'What if I cannot get it working?', a: 'When a technical fault prevents viewing and the team cannot resolve it within 5 days of purchase, you can request a refund. The details are set out in the [refund policy](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'Solving problems',
    items: [
      { q: 'What internet speed do I need?', a: 'Plan on about 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A cable to the router is more stable than Wi-Fi. The [buffering guide](/blog/stop-iptv-buffering/) goes through every check in order.' },
      { q: 'One channel will not load. What should I do?', a: 'Open two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). More fixes are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'At any hour. Real people answer WhatsApp messages 24/7 about installation, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[3],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[3].items[0],
  faqCategories[5].items[0],
  faqCategories[4].items[1],
  faqCategories[1].items[4],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. Testing NovaStar IPTV costs nothing and you never share card details. The team sends trial access over WhatsApp.' },
  { q: 'What should I test during the trial?', a: 'Live channels, the TV guide and the picture quality on your own device and connection. Name the channels you care about in the form, and see our [plan guide](/blog/iptv-plan-guide/) for more things worth checking.' },
  { q: 'What happens once the trial ends?', a: 'You are not charged. If you enjoyed it, choose a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Pick “MAG portal” in the form, then send the MAC address printed on the label underneath the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What is a credit worth?', a: 'One credit equals one month of service for one client connection. So a one-screen line for 12 months takes 12 credits, and a two-screen line for 3 months takes 6.' },
  { q: 'Who decides what my clients pay?', a: 'You do. Set prices that suit your market, and use the [profit calculator](/reseller/#calculator) to estimate your margin.' },
  { q: 'How do I get access to a panel?', a: 'Choose a credit package and send the request on WhatsApp. Once payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I look at the panel before buying?', a: 'Yes. Request a demo on WhatsApp and the team will walk you through creating and renewing a line.' },
  { q: 'Who looks after my clients?', a: 'You are the first contact for your own clients. NovaStar IPTV supports you, the reseller, on WhatsApp 24/7, and your clients can follow the free public [setup guides](/installation/).' },
];
