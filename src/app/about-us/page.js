import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'NovaStar IPTV | About Us: 4K IPTV Run by Real People';
const description =
  'NovaStar IPTV: 4K IPTV for the USA, Canada & Europe with 50,000+ channels, 200,000+ movies & series, a free trial, a 5-day refund window and 24/7 WhatsApp help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Everything in the open', text: 'Prices, installation guides and [policies](/terms-of-service/) are published in full, so you can decide with all the facts in front of you.' },
  { icon: 'devices', title: 'No new hardware', text: 'NovaStar IPTV runs on the [devices you already own](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [setup guide](/installation/) covers a single device, so you only read the steps that apply to you.' },
  { icon: 'chat', title: 'Human answers', text: 'Your message reaches a team member who looks at your real setup. Get in touch through the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About NovaStar IPTV"
        lead="NovaStar IPTV (also written Nova Star IPTV) is a [4K IPTV service](/features/) for viewers who want live TV, sport, movies and series on their own terms, without a cable contract, a satellite dish or any technical background."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/art/ns-world-orbit.webp" alt="Illustration of the USA, Canada and Europe joined by orbit lines around a glowing star" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What we do</h2>
            <p>
              We deliver live channels and an on-demand library over your home broadband, in up to 4K. Install a player on a <Link href="/devices/">device you already own</Link>, enter the login we send, and the full line-up appears, sorted by genre and country.
            </p>
            <h2>Why NovaStar exists</h2>
            <p>
              Very few households gather around a single TV any more. A match runs in the living room, a series plays on a tablet and the news is on a phone, frequently all at the same time. NovaStar IPTV is designed for exactly that: <Link href="/pricing/">straightforward plans</Link>, a <Link href="/free-trial/">free trial</Link> before you commit, and support that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="NovaStar IPTV in figures">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Our approach" title="Four commitments we stand by" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Made for the USA, Canada and Europe</h2>
          <p>
            NovaStar IPTV serves households across the USA, Canada and Europe, with national and local channels from those regions alongside packages from the rest of the globe. Looking for something particular? Visit the <Link href="/channels/">channels page</Link> or send us your list.
          </p>
          <h2>Open to resellers</h2>
          <p>
            Independent sellers can offer NovaStar IPTV to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel, credit packages and prices of their choosing.
          </p>
          <h2>Respect for rights holders</h2>
          <p>
            A published <Link href="/dmca/">copyright policy</Link> sets out how NovaStar IPTV handles notices, and every valid one is acted on.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Browse the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Want to talk to the NovaStar IPTV team?" text="Send us a WhatsApp message before you buy. Many answers are also waiting in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
