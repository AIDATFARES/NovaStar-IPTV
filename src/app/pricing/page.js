import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing, { PlanFinder } from '@/components/Pricing';
import ComparisonTable from '@/components/ComparisonTable';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText, SectionHead } from '@/components/ui';
import { pricingConfig, resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { promises } from '@/data/content';
import { formatMoney, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'NovaStar IPTV | IPTV Plans from $35: 4K, TV Guide & Up to 3 Screens';
const description =
  'NovaStar IPTV plans from $35: 50,000+ live channels, 200,000+ movies & series, 4K & Full HD, TV guide, 1–3 screens, free trial, 5-day refund and 24/7 WhatsApp.';
const path = '/pricing/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Pricing', path }];
  const from = formatMoney(lowestPlanPrice(1));
  const jump = [
    { href: '#all-plans', n: '1', label: 'Plan table', sub: `From ${from}` },
    { href: '#builder', n: '2', label: 'Plan builder', sub: 'Step by step' },
    { href: '#compare', n: '3', label: 'Compare', sub: 'Every detail' },
    { href: '#trial', n: '4', label: 'Free trial', sub: 'Watch first' },
  ];

  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd(), faqLd(pricingFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Pricing"
        title="NovaStar IPTV plans and prices for one, two or three screens"
        lead="Whichever plan you choose, NovaStar IPTV gives you all 50,000+ [live channels](/channels/), 200,000+ movies and series, 4K and Full HD, the TV guide, [setup guides](/installation/) and WhatsApp support at any hour. Only two choices remain: the number of screens and the number of months. The longer the plan, the cheaper each month."
      >
        <nav className="jump jump--four" aria-label="On this page">
          {jump.map((j) => (
            <a key={j.href} href={j.href} className="jump__item">
              <span className="jump__n">{j.n}</span>
              <span className="jump__label">{j.label}</span>
              <span className="jump__sub">{j.sub}</span>
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="section" id="all-plans" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="Plan table" title="Compare the three plan lengths" id="all-title">
            Change the screen count and every price in the table updates together. Two screens on a single plan cost 10% less than two separate one-screen plans.
          </SectionHead>
          <Pricing syncUrl planHeading="h3" />
        </div>
      </section>

      <section className="section section--alt" id="builder" aria-labelledby="builder-title">
        <div className="container">
          <SectionHead eyebrow="Plan builder" title="Rather build your plan one choice at a time?" id="builder-title">
            Set the screens first, then the length. The total, the monthly cost and the WhatsApp message update as you go, and a single tap sends us that exact plan and price.
          </SectionHead>
          <PlanFinder headingLevel="h3" />
        </div>
      </section>

      <section className="section" id="compare" aria-labelledby="compare-title">
        <div className="container">
          <SectionHead eyebrow="Details" title="Every plan, line by line" id="compare-title">
            What each plan length includes for one, two or three [screens playing at once](/faq/#plans).
          </SectionHead>
          {pricingConfig.deviceOptions.map((n) => (
            <div key={n} style={{ marginBottom: 40 }}>
              <h3>{n} screen{n > 1 ? 's' : ''} streaming together</h3>
              <ComparisonTable devices={n} />
            </div>
          ))}
        </div>
      </section>

      <section className="section section--alt" id="trial" aria-labelledby="inc-title">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow="Before you pay" title="Watch NovaStar IPTV free, then choose" id="inc-title">
              Share your device and the channels you follow, and trial access arrives on WhatsApp. No card needed and nothing to sign.
            </SectionHead>
            <div className="btn-row">
              <Link href="/free-trial/" className="btn btn--primary">Request a free trial <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Message us on WhatsApp</WhatsAppButton>
            </div>
          </div>
          <div className="grid promises promises--stack">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} selfPath={path} /></p>
                </div>
              </Reveal>
            ))}
            <div className="promise promise--link">
              <Icon name="coins" />
              <div>
                <h3>Want to sell IPTV to your own customers?</h3>
                <p>The <Link href="/reseller/">reseller program</Link> runs on credit packages from {formatMoney(resellerConfig.packages[0].price)} instead of retail plans.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="pfaq-title">
        <div className="container faq-center">
          <SectionHead center eyebrow="FAQ" title="Plan and payment questions" id="pfaq-title">
            Need something else? The [complete FAQ](/faq/) also covers devices, installation and support.
          </SectionHead>
          <FaqAccordion items={pricingFaq} />
        </div>
      </section>

      <CtaBand
        title="Torn between two plans?"
        text="Tell us who watches and on which screens, and we will point you to the right plan. Or start with a [free trial](/free-trial/)."
        primary={{ href: '/order/', label: 'Open the order form' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
