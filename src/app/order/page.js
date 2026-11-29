import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'NovaStar IPTV | Order IPTV Online: Plan, Screens & Device';
const description =
  'NovaStar IPTV order form: choose 3, 6 or 12 months, 1 to 3 screens and your device, then confirm on WhatsApp. Every plan includes 4K, a TV guide and 24/7 support.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Pricing', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Place your NovaStar IPTV order"
        lead="Choose your plan, screens and device, and NovaStar IPTV converts your answers into a ready-to-send WhatsApp message. A team member then confirms the total, payment and activation in the chat. Prefer to compare first? See [every price](/pricing/) or read the [refund policy](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
