import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { allFaq, faqCategories } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'NovaStar IPTV | IPTV FAQ: Free Trial, 4K, Screens & Refunds';
const description =
  'NovaStar IPTV FAQ: free trial, 50,000+ channels, 4K & Full HD, 1–3 screens, compatible devices, Xtream, M3U & MAG logins, payment and the 5-day refund window.';
const path = '/faq/';

export const metadata = buildMetadata({ title, description, path });

export default function FaqPage() {
  const crumbs = [{ name: 'FAQ', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'FAQPage' }), breadcrumbLd(crumbs), faqLd(allFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="FAQ"
        title="NovaStar IPTV FAQ: clear, honest answers"
        lead="The questions NovaStar IPTV customers raise most often, before and after ordering, grouped by topic. Step-by-step fixes live in the [help centre](/support/)."
      >
        <nav aria-label="FAQ topics" className="chip-row">
          {faqCategories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="chip">{c.title}</a>
          ))}
        </nav>
      </PageHero>

      <section className="section">
        <div className="container faq-layout">
          {faqCategories.map((c, i) => (
            <div key={c.id} id={c.id} className="faq-group">
              <h2><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span> {c.title}</h2>
              <FaqAccordion items={c.items} defaultOpen={-1} />
            </div>
          ))}
          <p className="muted">
            Looking for installation steps? Every device has a dedicated <Link href="/installation/">setup guide</Link>.
          </p>
        </div>
      </section>

      <CtaBand
        title="Your question isn’t here?"
        text="A real person replies on WhatsApp whenever you message, or you can use the [contact form](/contact/)."
        primary={{ href: '/free-trial/', label: 'Request a free trial' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
