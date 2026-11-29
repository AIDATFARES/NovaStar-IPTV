import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'NovaStar IPTV on Firestick & Fire TV: get a player from the Amazon Appstore, sign in once and stream 50,000+ channels in up to 4K. Clear steps and 24/7 WhatsApp help.',
  'android-tv': 'NovaStar IPTV on Android TV & Google TV: install a Google Play player, log in and enjoy live TV plus 200,000+ movies and series on the big screen within minutes.',
  'samsung-tv': 'NovaStar IPTV on a Samsung Smart TV, no extra box needed: choose a player in Samsung Apps, link your playlist and watch in 4K with the full TV guide (EPG).',
  'lg-tv': 'NovaStar IPTV on an LG Smart TV: add a webOS player from the Content Store, connect your playlist and stream sport, news and movies box-free. Quick fixes included.',
  'apple-tv': 'NovaStar IPTV on Apple TV: download a tvOS player, sign in with the Siri Remote and watch live channels and 4K films from the sofa. Simple steps and common fixes.',
  mag: 'NovaStar IPTV on a MAG box: send us the MAC address, enter the portal URL, restart, and your channels arrive with the TV guide. Error fixes and 24/7 WhatsApp help.',
  iphone: 'NovaStar IPTV on iPhone & iPad: install a player, sign in and carry live TV and full series everywhere, then AirPlay them to your TV at home. Ready in minutes.',
  android: 'NovaStar IPTV on Android phones & tablets: grab a Google Play player, log in and watch live TV and movies on the move, or cast them to your TV with one tap.',
  windows: 'NovaStar IPTV on a Windows PC: stream live TV and 4K movies with a Microsoft Store player or VLC and your M3U link. Step-by-step setup and fixes for common errors.',
  mac: 'NovaStar IPTV on Mac: turn a MacBook or iMac into a TV with a native player or VLC, with 50,000+ live channels and 200,000+ movies and series. Straightforward steps.',
};

const guideTitle = (name) => {
  const long = `NovaStar IPTV | How to Install IPTV on ${name} – Easy Guide`;
  const mid = `NovaStar IPTV | How to Install IPTV on ${name}`;
  return long.length <= 65 ? long : mid.length <= 65 ? mid : `NovaStar IPTV | Install IPTV on ${name}`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `NovaStar IPTV on ${g.device.seoName || g.device.name}: add a player app, sign in with your login and start streaming, with round-the-clock WhatsApp help.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Setup guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Setup guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Go to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Ask for help on WhatsApp
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>What you need first</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>Setting up NovaStar IPTV on {g.device.short}</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>Fixing common {g.device.short} issues</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>{g.device.short} questions</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Stuck on a step?</p>
              <p style={{ marginBottom: 16 }}>Send your device model and a photo of the screen, or browse the <Link href="/support/">help centre</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Similar guides</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">Handy links</p>
              <ul>
                <li><Link href="/devices/">Supported devices</Link></li>
                <li><Link href="/pricing/">Pricing</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/support/getting-started/#what-you-receive">Login types compared</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`All set to watch on ${g.device.short}?`}
        text="Pick a [NovaStar IPTV plan](/pricing/) or [request a free trial](/free-trial/). Your login arrives on WhatsApp the moment your line is active."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Talk to the team"
      />
    </>
  );
}
