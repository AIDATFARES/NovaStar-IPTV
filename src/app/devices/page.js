import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'NovaStar IPTV | IPTV on Firestick, Smart TV, MAG, Phone & PC';
const description =
  'NovaStar IPTV plays on Firestick, Samsung & LG TVs, Android TV, Apple TV, MAG, iPhone, Android, Windows & Mac via Xtream, M3U or MAG login, in 4K on 1–3 screens.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Compatible devices"
        title="Every device that plays NovaStar IPTV"
        lead="NovaStar IPTV runs inside player apps, which means nearly any modern TV, streaming stick, set-top box, phone, tablet or computer can handle it. Find your device below, note which app store it uses and open its [setup guide](/installation/). One plan covers every device; your screen count decides how many stream at once."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Your device is not here? Anything that runs a player able to read Xtream Codes or an M3U playlist should cope. <Link href="/contact/">Check with the team</Link> before ordering, or read the{' '}
            <Link href="/support/getting-started/#what-you-receive">article on IPTV login types</Link>.
          </p>
        </div>
      </section>
      <CtaBand
        title="Not sure which device to use?"
        text="Let the [NovaStar IPTV team](/contact/) know what is connected to your TV and we will suggest the smoothest route. The [login types article](/support/getting-started/#what-you-receive) also compares the options."
        primary={{ href: '/installation/', label: 'Open the setup guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
