import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'NovaStar IPTV | Free IPTV Trial: Test 4K Channels at Home';
const description =
  'NovaStar IPTV free trial: test live channels, the TV guide and 4K picture quality on your own TV and connection before paying. No card required, ask on WhatsApp.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Fill in a short form', text: 'Your device, your player and the channels you want to try. It takes around a minute.' },
  { icon: 'whatsapp', title: 'Hit send', text: 'The form opens WhatsApp with your answers already written. All that is left is to send it.' },
  { icon: 'play', title: 'Watch, then choose', text: 'We reply with trial access. Judge the picture on your own screen and your own internet line.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Free trial', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Free trial"
        title="Test NovaStar IPTV free on your own TV"
        lead="The only test that matters happens in your living room: your TV, your connection and the channels you actually watch. NovaStar IPTV offers a free trial on request, with no card and no strings. Choose a [plan](/pricing/) afterwards only if you are satisfied."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="How the free trial works">
            <h2 className="heading-style trial-aside__title">How the trial works</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> Make the most of the trial: read the <Link href="/blog/iptv-plan-guide/">plan guide</Link> and your device’s <Link href="/installation/">setup guide</Link> beforehand.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">Trial questions</span>
            <h2 id="tfaq-title">Before you start the trial</h2>
            <p>Anything else? <Link href="/contact/">Message the team</Link> whenever you like.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
