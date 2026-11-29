import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ScreenGallery from '@/components/ScreenGallery';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { categories, categoryTabs } from '@/data/content';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'NovaStar IPTV | 50,000+ Live Channels in 4K & Full HD';
const description =
  'NovaStar IPTV channel line-up: 50,000+ live channels plus 200,000+ movies & series in 4K & Full HD, with sport, news, kids and world TV and a built-in TV guide.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Channels', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Line-up & library"
        title="50,000+ live channels and a 200,000+ title library"
        lead="NovaStar IPTV arranges its line-up by genre and by country, so live sport, news, children’s TV and international packages are always close at hand. All of it comes with every [plan](/pricing/), in 4K or Full HD, together with the programme guide."
      />

      <section className="section section--tight" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="The line-up exactly as your screen shows it" id="gallery-title">
            Each capture was taken in a player app signed in to the service: live games next to the guide, national and local stations, premium drama and the on-demand shelves. Filter by type and open any image at full size.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}><strong>{s.value}</strong> <span>{s.label}</span></li>
            ))}
          </ul>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Ready to watch these channels on your own screen?</p>
              <p>Choose a <Link href="/pricing/">plan</Link>, or check first that your <Link href="/devices/">device</Link> is supported.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Check a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="How it is arranged" title="Five families of channels, one login" id="groups-title">
            Channel names and packages change over time, so rather than publish a list that would quickly go stale, this section shows how the line-up is structured. After one specific channel? [Ask us](/contact/) or look for it during a [free trial](/free-trial/).
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`bento__card bento__card--${c.tone} bento__card--static`}>
                      <div className="bento__head">
                        <span className="bento__icon"><Icon name={c.icon} /></span>
                        <h4 className="bento__title">{c.title}</h4>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quality-title">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-frame media-frame--tilt">
              <Image src="/images/art/ns-world-orbit.webp" alt="Illustration of the USA, Canada and Europe joined by orbit lines, with channels sourced from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="Picture & guide" title="Picture, programme guide and uptime" id="quality-title" />
            <ul className="check-list check-list--big">
              <li><Icon name="check" /> <span><strong>4K and Full HD.</strong> Many channels and titles stream in 4K, the others in Full HD. Your connection and device set the ceiling, as the <Link href="/blog/stop-iptv-buffering/">buffering guide</Link> shows.</span></li>
              <li><Icon name="check" /> <span><strong>A reliable TV guide.</strong> Now and next for every channel, in apps that support EPG. If the listings vanish, try the <Link href="/support/troubleshooting/#empty-guide">guide fixes</Link>.</span></li>
              <li><Icon name="check" /> <span><strong>99.9% server uptime.</strong> Capacity is planned around busy evenings and major events. If one channel misbehaves, the <Link href="/support/troubleshooting/">troubleshooting page</Link> says what to check.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Check that your must-have channel is included"
        text="Ask us before buying, or find it yourself during a [free trial](/free-trial/)."
        primary={{ href: '/pricing/', label: 'View NovaStar IPTV plans' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Check a channel"
      />
    </>
  );
}
