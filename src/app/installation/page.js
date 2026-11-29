import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups } from '@/data/devices';
import { guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'NovaStar IPTV | IPTV Setup Guides: Xtream, M3U & MAG Portal';
const description =
  'NovaStar IPTV setup guides for 10 devices: Firestick, Samsung & LG TVs, Apple TV, MAG, phones and computers, with Xtream, M3U and portal steps plus 24/7 help.';
const path = '/installation/';

export const metadata = buildMetadata({ title, description, path });

export default function InstallationIndex() {
  const crumbs = [{ name: 'Setup guides', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Setup guides"
        title="Set up NovaStar IPTV on whatever you watch"
        lead="Choose your device and follow its guide, from installing a player to playing the first channel. Most installs take just a few minutes. If your screen does not match the steps, the NovaStar IPTV team helps on WhatsApp around the clock, and the [help centre](/support/) covers the usual errors."
      />

      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = guides.filter((gd) => gd.device.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((gd, i) => (
                    <Reveal key={gd.slug} delay={(i % 4) * 0.05}>
                      <Link href={`/installation/${gd.slug}/`} className="device-card">
                        <div className="icon-badge"><Icon name={gd.device.icon} /></div>
                        <h3>{gd.device.name}</h3>
                        <p>{gd.steps.length} steps · {gd.device.store ? gd.device.store : 'Portal login, no app needed'}</p>
                        <span className="text-link">Open the guide <Icon name="arrow" /></span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Before you start" title="Three things to have ready" />
          <div className="grid grid--3">
            <div className="card">
              <div className="icon-badge"><Icon name="doc" /></div>
              <h3>Your login</h3>
              <p>Delivered as soon as your plan or trial begins: an <Link href="/support/getting-started/#what-you-receive">Xtream Codes login or an M3U link</Link>, or a MAG portal address.</p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="wifi" /></div>
              <h3>A stable connection</h3>
              <p>
                Count on roughly 10 Mbps per Full HD screen and 25 Mbps or more for 4K. A network cable beats Wi-Fi for stability, as the <Link href="/blog/stop-iptv-buffering/">buffering guide</Link> shows.
              </p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="play" /></div>
              <h3>A player app</h3>
              <p>When you <Link href="/order/">order</Link> or request a <Link href="/free-trial/">free trial</Link>, we name a player that suits your device.</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Would you like a guided setup?"
        text="Send your device model through the [contact page](/contact/) and a member of the NovaStar IPTV team will take you through it screen by screen."
        primary={{ href: '/pricing/', label: 'See the plans' }}
        whatsappMessage={whatsappMessages.support}
        whatsappLabel="Ask for setup help"
      />
    </>
  );
}
