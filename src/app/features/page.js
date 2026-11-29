import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'NovaStar IPTV | IPTV Features: 4K, TV Guide, VOD & 3 Screens';
const description =
  'NovaStar IPTV features: 50,000+ live channels, 200,000+ movies & series in 4K & Full HD, TV guide, Xtream, M3U & MAG logins, 1–3 screens, 24/7 WhatsApp support.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live channels you can actually find',
    text: 'Channels are sorted by genre and country, each with its logo and the show on air right now. Move between sport, news and entertainment in a click or two, and keep favourites fixed at the top of the list.',
    points: ['50,000+ live channels', 'Now and next in the programme guide', 'Favourites and recently watched lists in most apps'],
    image: '/images/screens/ns-live-local-morning.webp',
    alt: 'NovaStar IPTV player listing local network stations city by city, a breakfast show playing and the guide timeline below',
    w: 1920,
    h: 980,
    raw: true,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ movies and series, whenever suits you',
    text: 'Movies and shows have shelves of their own, complete with artwork and ratings. Episodes are ordered by season, and most players pick up from the precise moment you paused.',
    points: ['Movies and full series', 'Artwork, ratings and plot summaries', 'Resume playback in most apps'],
    image: '/images/screens/ns-vod-4k-series.webp',
    alt: 'NovaStar IPTV 4K series shelf with rows of posters, each labelled with its year and rating',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'A single login for TV, laptop and phone',
    text: 'Put the player on every device in the house. Your plan sets how many stream at once, so a game, a drama and a cartoon can all run side by side.',
    points: ['1, 2 or 3 screens together', 'Smart TVs, sticks, MAG boxes, phones and computers', 'A setup guide for every device'],
    image: '/images/art/ns-device-constellation.webp',
    alt: 'Illustration of a TV, a laptop and a phone streaming NovaStar IPTV under a line of stars',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="NovaStar IPTV features, explained for real living rooms"
        lead="NovaStar IPTV bundles live channels, an on-demand library, a programme guide and three login options into one subscription. Here is how each piece behaves at home, so you know exactly what you get before comparing the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight features in every NovaStar IPTV plan" id="all-features-title">
            All eight come with every [plan](/pricing/), whatever its length or number of screens.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--tilt">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways to sign in" id="login-title">
            You receive the login type that suits your device. The [login types article](/support/getting-started/#what-you-receive) compares all three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It loads channel groups, the programme guide and the on-demand library in one go, which is why most current players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>One web link that nearly every player understands, <Link href="/installation/windows/">VLC on a desktop computer</Link> included.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Built for MAG set-top boxes and linked to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="See every feature on your own TV"
        text="Request a [free trial](/free-trial/) or go straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
