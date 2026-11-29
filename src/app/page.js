import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing, { PlanFinder } from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'NovaStar IPTV | Premium 4K IPTV for the USA, Canada & Europe';
const description =
  'NovaStar IPTV: 50,000+ live channels, 200,000+ movies & series in 4K and Full HD, TV guide, up to 3 screens, 99.9% uptime, free trial, 24/7 WhatsApp help.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: copy on the left, framed player on the right inside an orbit ring */}
      <section className="nv-hero" aria-labelledby="hero-title">
        <div className="container nv-hero__grid">
          <div className="nv-hero__copy hero-enter">
            <p className="nv-hero__pill">
              <b>4K</b> {homeFrom ? `Plans from ${homeFrom}` : 'Official NovaStar IPTV website'}
            </p>
            <h1 id="hero-title">
              <span className="gradient-text">NovaStar IPTV</span> – The Premier IPTV Provider for the USA, Canada, and Europe
            </h1>
            <p className="lead">
              Switch on a brighter evening. NovaStar IPTV delivers <Link href="/channels/">50,000+ live channels</Link> and 200,000+ movies and series in up to 4K, carried by servers with 99.9% uptime. Keep the <Link href="/devices/">TV, stick or phone you already own</Link> and get set up with our <Link href="/installation/">device-by-device guides</Link>.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                Explore subscription plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Get a free trial
                </WhatsAppButton>
              )}
            </div>
            <ul className="nv-hero__points">
              <li><Icon name="spark" /> Up to 4K</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> 24/7 WhatsApp</li>
            </ul>
          </div>

          <div className="nv-hero__stage">
            <span className="nv-hero__nova" aria-hidden="true" />
            <span className="nv-hero__orbit" aria-hidden="true" />
            <div className="hero__screen">
              <Image
                src="/images/screens/ns-live-premium.webp"
                alt="NovaStar IPTV player showing an HBO Max premium drama channel group, with a period drama playing in the preview"
                width={1920}
                height={918}
                sizes="(max-width: 1000px) 100vw, 660px"
                priority
                unoptimized
              />
            </div>
            <span className="nv-hero__float nv-hero__float--a" aria-hidden="true">
              <Icon name="tv" /> {facts.channelCount.toLocaleString('en-US')}+ channels
            </span>
            <span className="nv-hero__float nv-hero__float--b" aria-hidden="true">
              <Icon name="spark" /> {lowestMonthly ? `From ${lowestMonthly}/mo` : '1 to 3 screens'}
            </span>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section section--alt" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="From order to first channel in three moves" id="how-title">
            No satellite dish, no technician visit and no rented decoder. All you need is a [supported device](/devices/) and a home broadband connection.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Plans */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Plans & prices" title="One full line-up, three plan lengths" id="plans-title">
            Every plan opens the complete [channel line-up](/channels/), the on-demand library, 4K and Full HD streams, the TV guide and [round-the-clock help](/support/). Pick a longer plan and each month costs you less.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Player screenshot showcase */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface & 4K feeds" title="Look inside the NovaStar IPTV player" id="gallery-title">
            Untouched captures from a player app: live sport next to its channel lists, news and local stations, premium drama, films and complete series. All of it comes with one [NovaStar IPTV plan](/pricing/), and the [channels page](/channels/) explains how the groups are organised.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Ready to watch these channels on your own screen?</p>
              <p>Look over the <Link href="/pricing/">plans</Link>, confirm your <Link href="/devices/">device</Link>, or ask us to check that a channel you love is on the list.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Check a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Devices */}
      <section className="section" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Plays on the screens you already have" id="devices-title">
            NovaStar IPTV works on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers, and each one has a setup guide of its own.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">All supported devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Content sections */}
      <section className="section section--alt" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What’s on" title="Live and on-demand, sorted into clear groups" id="cats-title" center>
            Sport, cinema, news, family viewing and international TV each sit in their own place, so the big match or tonight’s episode is never more than a few clicks away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Plan builder */}
      <section className="section" id="build" aria-labelledby="build-title">
        <div className="container">
          <div className="build-intro">
            <Reveal>
              <span className="eyebrow">Plan builder</span>
              <h2 id="build-title">Build one plan for the whole household</h2>
              <p className="lead">
                With two or three screens, football can play in the living room while a series runs in the bedroom and cartoons keep a tablet busy, all on a single NovaStar IPTV login. Set it up below and send it in one tap.
              </p>
              <ul className="check-list">
                <li><Icon name="check" /> <span>Two screens cost 10% less than buying two one-screen plans</span></li>
                <li><Icon name="check" /> <span>Install on as many devices as you like; the screen count is how many play together</span></li>
                <li><Icon name="check" /> <span>Still weighing it up? Our <Link href="/blog/iptv-plan-guide/">guide to picking a plan</Link> walks through the numbers</span></li>
              </ul>
            </Reveal>
            <Reveal>
              <div className="media-frame media-frame--tilt">
                <Image
                  src="/images/art/ns-household-screens.webp"
                  alt="Illustration of a single NovaStar IPTV login playing on a TV, a laptop and a phone at once"
                  width={1200}
                  height={800}
                  sizes="(max-width: 900px) 100vw, 540px"
                />
              </div>
            </Reveal>
          </div>
          <PlanFinder />
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section section--tight" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">Reseller program</span>
              <h2 id="resell-title">Run your own IPTV business on NovaStar IPTV</h2>
              <p className="lead">
                Buy credits in bulk, open client lines from a personal panel and set your own selling price. One credit equals one month on one connection, and packages start at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Explore the reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Your own panel</strong> to open, renew and monitor client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packages</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A margin calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A direct WhatsApp line</strong> to the NovaStar IPTV team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ: sticky intro on the left, questions on the right */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-orbit">
          <div className="faq-orbit__intro">
            <SectionHead eyebrow="FAQ" title="Questions we hear before people order" id="faq-title">
              Quick, honest answers. The [full FAQ](/faq/) and the [help centre](/support/) go further.
            </SectionHead>
            <div className="faq-foot">
              <p>Something else on your mind?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Ask the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Plain-English IPTV guides" id="blog-title">
            Two detailed articles from the NovaStar IPTV team, both on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Your next great night in starts here"
        text="Choose a plan today, or [request a free trial](/free-trial/) and see the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'View NovaStar IPTV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
