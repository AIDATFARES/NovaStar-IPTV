/** Marketing content blocks. Every statement here must stay true for NovaStar IPTV. */

/**
 * Viewing sections (homepage grid + /channels/).
 * No per-section channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & live TV' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'International' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, league after league', text: 'Club competitions, continental cup evenings and national-team fixtures, with each kick-off listed in the guide ahead of time.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'Ice hockey, basketball, baseball and gridiron', text: 'Dedicated sports networks alongside event channels for single games, which makes a packed night of fixtures simple to track.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing, boxing and MMA', text: 'Qualifying sessions, grand prix days and fight cards sit together in their own groups, frequently with more than one commentary language.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A deep film catalogue', text: 'New arrivals, older favourites and genre shelves inside a library of 200,000+ titles, each with artwork, a rating and a plot summary.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Whole series, season by season', text: 'Episodes are ordered by season, so starting a show from episode one or resuming mid-season takes a couple of clicks.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'Separate 4K shelves', text: 'Ultra HD channels and titles have their own groups, with Full HD copies next to them for older TVs or slower connections.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News that never stops', text: 'Global and national news channels on air around the clock, from breakfast bulletins to breaking coverage late at night.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'National networks and local stations', text: 'Big broadcast networks and their regional affiliates, sorted by city, each showing the current and upcoming programme.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentary, music and lifestyle', text: 'Nature, history, travel, cooking, reality and music channels for the nights when no big game is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Children’s channels and cartoons', text: 'Kids’ channels live in groups of their own, and many player apps let parents lock adult sections behind a PIN code.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family movie nights', text: 'Animated features and all-ages films in the on-demand library, ready for a wet weekend or a Friday night in.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from home, wherever home is', text: 'Television from Europe, Latin America, Africa, the Middle East and Asia, so households that speak several languages can watch in each of them.' },
];

export const steps = [
  { n: 1, title: 'Choose a plan', text: 'Select 3, 6 or 12 months and 1, 2 or 3 screens on the [pricing page](/pricing/). Prefer to test first? Request a [free trial](/free-trial/).', href: '/pricing/', cta: 'Compare plans' },
  { n: 2, title: 'Confirm in WhatsApp', text: 'Your selection opens as a pre-written message. Once payment is settled, your [Xtream, M3U or MAG login](/support/getting-started/#what-you-receive) is sent in the same conversation.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Sign in and press play', text: 'Follow the [guide for your device](/installation/), enter the login and the channel list appears. If anything stalls, someone is online to help at any hour.', href: '/installation/', cta: 'Browse setup guides' },
];

/** Genuine customer reviews only. Keep empty until there are real, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots supplied by the owner (D:/iptv img/tv): app title bar
 * cropped, upscaled to 1920px wide and served without re-compression.
 * Captions describe only what is visible; channels come from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sports' },
  { id: 'tv', label: 'Live TV, news & 4K series' },
];

const S = (name) => `/images/screens/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'ns-vod-4k-series': [1920, 952], 'ns-vod-anime': [1920, 951], 'ns-vod-family': [1920, 951],
  'ns-sports-college-football': [1920, 951], 'ns-sports-basketball': [1920, 946], 'ns-sports-baseball': [1920, 946],
  'ns-live-evening-news': [1920, 947], 'ns-live-world-news': [1920, 950], 'ns-sports-studio': [1920, 946],
  'ns-sports-motorsport': [1920, 946], 'ns-sports-football-night': [1920, 952], 'ns-sports-football-day': [1920, 950],
  'ns-live-premium': [1920, 918], 'ns-live-local-morning': [1920, 980], 'ns-live-regional': [1920, 971],
  'ns-sports-hockey': [1920, 968],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'hockey', cat: 'sport', tag: 'Ice hockey', image: S('ns-sports-hockey'), title: 'Ice hockey live, schedule below', text: 'A hockey game fills the preview while the sports group runs down the side and the day’s line-up scrolls along the timeline.' },
  { id: '4k-series', cat: 'tv', tag: '4K series', image: S('ns-vod-4k-series'), title: 'Ultra HD series, poster by poster', text: 'A grid of 4K series with the release year and rating under each poster, plus dozens of other series groups in the menu.' },
  { id: 'football-night', cat: 'sport', tag: 'Football', image: S('ns-sports-football-night'), title: 'European club football on replay', text: 'A replay group packed with continental club fixtures, one floodlit match playing with the score and clock in the corner.' },
  { id: 'world-news', cat: 'tv', tag: 'World news', image: S('ns-live-world-news'), title: 'Rolling international news', text: 'A group of round-the-clock news channels, each line showing the programme currently on air next to the live picture.' },
  { id: 'college-football', cat: 'sport', tag: 'Gridiron', image: S('ns-sports-college-football'), title: 'College football on a Saturday', text: 'A snap at the line of scrimmage on a sports network, with other games and their kick-off times listed beside it.' },
  { id: 'anime', cat: 'tv', tag: 'Anime', image: S('ns-vod-anime'), title: 'Anime on demand', text: 'An anime shelf in poster view, mixing long-running classics with newer seasons, every title labelled with its year.' },
  { id: 'baseball', cat: 'sport', tag: 'Baseball', image: S('ns-sports-baseball'), title: 'A channel for every ball game', text: 'A baseball package where each game gets its own channel, named after both teams with the first-pitch time.' },
  { id: 'premium', cat: 'tv', tag: 'Premium', image: S('ns-live-premium'), title: 'Premium drama networks', text: 'A premium entertainment group playing a period drama, with its sister channels lined up down the left side.' },
  { id: 'motorsport', cat: 'sport', tag: 'Motorsport', image: S('ns-sports-motorsport'), title: 'Race weekend, trackside', text: 'A motorsport group with channels in several languages, here airing a pit-lane interview ahead of the start.' },
  { id: 'local-morning', cat: 'tv', tag: 'Networks', image: S('ns-live-local-morning'), title: 'Network affiliates by city', text: 'Local stations of a national network sorted city by city, a breakfast show in the preview and the next programmes in the guide.' },
  { id: 'football-day', cat: 'sport', tag: 'Football', image: S('ns-sports-football-day'), title: 'Daytime club match', text: 'A second club fixture on a replay channel, played in afternoon sun, with the scoreline running across the top.' },
  { id: 'family', cat: 'tv', tag: 'Family', image: S('ns-vod-family'), title: 'Family series, newest first', text: 'A family series category sorted by date added, with animated and live-action shows side by side in the poster grid.' },
  { id: 'basketball', cat: 'sport', tag: 'Basketball', image: S('ns-sports-basketball'), title: 'One channel per basketball game', text: 'Individual basketball games on their own channels, the player showing the final screen of a summer-league fixture.' },
  { id: 'evening-news', cat: 'tv', tag: 'News', image: S('ns-live-evening-news'), title: 'Entertainment channels with live news', text: 'A general entertainment group where each channel lists its current show, with a news bulletin playing in the preview.' },
  { id: 'studio', cat: 'sport', tag: 'Sports TV', image: S('ns-sports-studio'), title: 'A numbered sports channel pack', text: 'A run of premium sports channels listed in order, with a studio analysis programme in the preview window.' },
  { id: 'regional', cat: 'tv', tag: 'Local TV', image: S('ns-live-regional'), title: 'Weekend magazine on a local station', text: 'A regional channel showing a weekend feature filmed inside a country store, with the following shows queued in the guide.' },
];

/** Headline numbers (confirmed facts only — see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
];

export const features = [
  { icon: 'spark', title: 'Sharp 4K and Full HD', text: 'A large share of channels and titles stream in 4K Ultra HD, with Full HD on the rest. The final picture also depends on the source, the device and [your connection speed](/blog/stop-iptv-buffering/).' },
  { icon: 'epg', title: 'Programme guide included', text: 'The EPG appears inside compatible apps, so tonight’s schedule is one glance away and channel-hopping becomes optional.' },
  { icon: 'devices', title: 'Use what you own', text: 'One player app on a [device already in your home](/devices/) is enough: Fire TV, a Smart TV, Apple TV, a MAG box, a phone, a tablet or a computer.' },
  { icon: 'doc', title: 'Three ways to log in', text: 'Xtream Codes, an M3U playlist link or a MAG portal. The [login types article](/support/getting-started/#what-you-receive) shows which one your app needs.' },
  { icon: 'grid', title: 'Tidy channel groups', text: 'Sport, news, movies, kids and international TV are sorted by type and country, which keeps the [channel line-up](/channels/) fast to scroll.' },
  { icon: 'screens', title: 'One to three screens', text: 'Choose how many devices play at the same moment. Install on as many as you like; the [screen count of your plan](/pricing/) sets how many stream together.' },
  { icon: 'chat', title: 'Real help, any hour', text: 'Write to the [support desk](/support/) whenever you need. A team member checks your device and app and replies with steps that match.' },
  { icon: 'gift', title: 'Try it first', text: 'Request a [free trial](/free-trial/) and judge the picture on your own TV and internet line before paying anything.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial on request', text: 'A [free trial](/free-trial/) lets you watch NovaStar IPTV on your own screen before you decide.' },
  { icon: 'plans', title: 'Prices in plain sight', text: '[Each plan](/pricing/) shows its total, its length and its screen count. No contract, no hidden extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'When a technical fault blocks playback and support cannot fix it, the [refund policy](/refund-policy/) covers the first 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Designed for viewers across the USA, Canada and Europe, with channels sourced from around the world.' },
];
