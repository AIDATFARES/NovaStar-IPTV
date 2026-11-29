'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { pricingConfig } from '@/config/pricing';
import { facts, whatsappMessages } from '@/config/site';
import { activeDurations, formatMoney, getDiscount, getPrice, planFeatures, savingsVsShortest } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';

const screensLabel = (n) => `${n} screen${n > 1 ? 's' : ''}`;
const audience = { 1: 'Solo', 2: 'Duo', 3: 'Household' };

/**
 * Accessible segmented control (radiogroup; arrow keys move the choice).
 * @param {{ label: string, options: {value: any, label: string, sub?: string}[], value: any, onChange: Function, name: string }} props
 */
export function Segmented({ label, options, value, onChange, name }) {
  const idx = options.findIndex((o) => o.value === value);
  const refs = useRef([]);
  const onKey = (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    const next = (idx + dir + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  };
  return (
    <div className="seg" role="radiogroup" aria-label={label} onKeyDown={onKey} style={{ '--index': idx, '--count': options.length }} data-name={name}>
      <span className="seg__thumb" aria-hidden="true" />
      {options.map((o, i) => (
        <button
          key={String(o.value)}
          ref={(el) => (refs.current[i] = el)}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          tabIndex={value === o.value ? 0 : -1}
          onClick={() => onChange(o.value)}
        >
          <span className="seg__label">{o.label}</span>
          {o.sub && <span className="seg__sub">{o.sub}</span>}
        </button>
      ))}
    </div>
  );
}

function useUrlSync(enabled, devices, setDevices, duration, setDuration) {
  useEffect(() => {
    if (!enabled) return;
    const p = new URLSearchParams(window.location.search);
    const d = Number(p.get('devices'));
    const plan = p.get('plan');
    if (pricingConfig.deviceOptions.includes(d)) setDevices(d);
    if (plan && activeDurations().some((x) => x.id === plan)) setDuration?.(plan);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);
  useEffect(() => {
    if (!enabled) return;
    const url = new URL(window.location.href);
    url.searchParams.set('devices', String(devices));
    if (duration) url.searchParams.set('plan', duration);
    window.history.replaceState(null, '', url);
  }, [enabled, devices, duration]);
}

/**
 * Plan builder: pick screens and length, and a live "ticket" shows the total,
 * the monthly equivalent and a WhatsApp button carrying that exact selection.
 */
export function PlanFinder({ syncUrl = false, headingLevel: H = 'h3' }) {
  const durations = activeDurations();
  const highlighted = pricingConfig.highlightedDuration;
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const [durationId, setDurationId] = useState(durations.some((d) => d.id === highlighted) ? highlighted : durations[0]?.id);
  const [pulse, setPulse] = useState(0);
  useUrlSync(syncUrl, devices, setDevices, durationId, setDurationId);

  const duration = durations.find((d) => d.id === durationId);
  const { price } = getPrice(devices, durationId);
  const formatted = formatMoney(price);
  const discount = getDiscount(devices, durationId);
  const saving = savingsVsShortest(devices, durationId);
  const perMonth = price != null ? formatMoney(price / duration.months) : null;
  const wa = formatted ? whatsappMessages.planPrice(duration.label, devices, formatted) : whatsappMessages.plan(duration.label, devices);

  const set = (fn) => (v) => { fn(v); setPulse((n) => n + 1); };

  return (
    <div className="builder">
      <div className="builder__controls">
        <div className="builder__group">
          <p className="builder__label"><span aria-hidden="true">A</span> Screens that will stream together</p>
          <Segmented
            name="screens"
            label="Screens that stream together"
            value={devices}
            onChange={set(setDevices)}
            options={pricingConfig.deviceOptions.map((n) => ({ value: n, label: screensLabel(n), sub: audience[n] }))}
          />
        </div>
        <div className="builder__group">
          <p className="builder__label"><span aria-hidden="true">B</span> How long the plan lasts</p>
          <Segmented
            name="duration"
            label="Plan length"
            value={durationId}
            onChange={set(setDurationId)}
            options={durations.map((d) => ({ value: d.id, label: d.label, sub: pricingConfig.badges[d.id] || (d.months === 3 ? 'Starter' : 'Half-year') }))}
          />
        </div>
        <ul className="builder__includes">
          {planFeatures().slice(0, 4).map((f) => (
            <li key={f.text}><Icon name="check" /> {f.text}</li>
          ))}
        </ul>
      </div>

      <div className="builder__ticket" aria-live="polite">
        <div key={pulse} className="builder__ticket-inner">
          <span className="builder__kicker">Your NovaStar selection</span>
          <H className="builder__title">{duration.label} · {screensLabel(devices)}</H>
          <div className="builder__price">
            {discount && <s className="builder__was">{formatMoney(discount.compareAt)}</s>}
            <span className="builder__amount">{formatted ?? 'On request'}</span>
            <span className="builder__once">one payment</span>
          </div>
          {perMonth && <p className="builder__permonth">Works out at <strong>{perMonth}</strong> a month for {screensLabel(devices)}.</p>}
          <div className="builder__tags">
            {discount && <span className="tag tag--warm">10% off — save {formatMoney(discount.saved)}</span>}
            {saving && <span className="tag">Save {saving.pct}% vs {saving.baseMonths}-month plan</span>}
            {pricingConfig.badges[durationId] && <span className="tag tag--warm">{pricingConfig.badges[durationId]}</span>}
          </div>
          <div className="builder__perf" aria-hidden="true" />
          <a className="btn btn--wa btn--lg btn--block" href={whatsappUrl(wa)} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" /> Send this plan on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <Link href={`/order/?plan=${durationId}&devices=${devices}`} className="btn btn--ghost btn--block">
            Rather fill in a form? Order online <Icon name="arrow" />
          </Link>
          <p className="builder__note">No payment is taken on this website. You agree on payment and activation with the team in the WhatsApp chat.</p>
        </div>
      </div>
    </div>
  );
}

/** Rows of the plan table. Each row is one line across every plan column. */
function tableRows(devices) {
  return [
    { id: 'access', label: 'Access', render: (d) => `${d.months} months` },
    { id: 'screens', label: 'Screens at once', render: () => screensLabel(devices) },
    { id: 'library', label: 'Live channels & on demand', render: () => true },
    facts.maxQuality && { id: 'quality', label: '4K & Full HD streams', render: () => true },
    facts.epgAvailable && { id: 'epg', label: 'TV guide (EPG)', render: () => true },
    facts.supportHours && { id: 'help', label: `${facts.supportHours} WhatsApp help`, render: () => true },
  ].filter(Boolean);
}

const lengthName = { 3: 'Spark', 6: 'Orbit', 12: 'Supernova' };

function PlanColumn({ duration, devices, rows, highlighted, badge, heading: H = 'h3' }) {
  const { price } = getPrice(devices, duration.id);
  const discount = getDiscount(devices, duration.id);
  const formatted = formatMoney(price);
  const perMonth = price != null && duration.months > 1 ? formatMoney(price / duration.months) : null;
  const saving = savingsVsShortest(devices, duration.id);
  const wa = formatted ? whatsappMessages.planPrice(duration.label, devices, formatted) : whatsappMessages.plan(duration.label, devices);

  return (
    <article className={`ptable__col${highlighted ? ' ptable__col--star' : ''}`} aria-label={`${duration.label} plan, ${screensLabel(devices)}`}>
      <div className="ptable__head">
        {badge && <span className="ptable__badge"><Icon name="spark" /> {badge}</span>}
        <span className="ptable__kicker">{lengthName[duration.months] || 'Plan'}</span>
        <H className="ptable__name">{duration.label}</H>
      </div>
      <div className="ptable__money">
        <div className="ptable__price">
          <span className="ptable__amount">{formatted ?? 'On request'}</span>
          {discount && <s className="ptable__was">{formatMoney(discount.compareAt)}</s>}
        </div>
        {perMonth && <p className="ptable__pm">about {perMonth} per month</p>}
        <div className="ptable__tags">
          {discount && <span className="tag tag--warm">10% off — save {formatMoney(discount.saved)}</span>}
          {!discount && saving && <span className="tag">Save {saving.pct}% vs {saving.baseMonths}-month plan</span>}
          {!discount && !saving && <span className="tag">Lowest upfront price</span>}
        </div>
      </div>
      {rows.map((r) => {
        const v = r.render(duration);
        return (
          <div key={r.id} className="ptable__cell">
            <span className="ptable__cell-label">{r.label}</span>
            {v === true ? (
              <span className="ptable__yes"><Icon name="check" /><span className="sr-only">Included</span></span>
            ) : (
              <span className="ptable__val">{v}</span>
            )}
          </div>
        );
      })}
      <div className="ptable__actions">
        <a className={`btn ${highlighted ? 'btn--primary' : 'btn--secondary'} btn--block`} href={whatsappUrl(wa)} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" /> Get {duration.label}<span className="sr-only"> for {screensLabel(devices)} on WhatsApp (opens in a new tab)</span>
        </a>
        <Link href={`/order/?plan=${duration.id}&devices=${devices}`} className="ptable__order">
          or order with the form<span className="sr-only"> for {duration.label}, {screensLabel(devices)}</span>
        </Link>
      </div>
    </article>
  );
}

/**
 * Plan table: a screens switch on top, then one column per plan length with
 * aligned rows (subgrid). A legend column names each row on wide screens; on
 * phones every cell shows its own label and the columns stack as cards.
 */
export default function Pricing({ syncUrl = false, planHeading = 'h3' }) {
  const [devices, setDevices] = useState(pricingConfig.defaultDevices);
  const [switching, setSwitching] = useState(false);
  const durations = activeDurations();
  const features = planFeatures();
  const rows = tableRows(devices);
  useUrlSync(syncUrl, devices, setDevices);

  const change = (n) => {
    if (n === devices) return;
    setSwitching(true);
    setTimeout(() => {
      setDevices(n);
      setSwitching(false);
    }, 140);
  };

  return (
    <div className="ptable-wrap">
      <div className="ptable-switch">
        <span className="ptable-switch__label"><Icon name="screens" /> Show prices for</span>
        <Segmented
          name="plan-screens"
          label="Show prices for"
          value={devices}
          onChange={change}
          options={pricingConfig.deviceOptions.map((n) => ({ value: n, label: screensLabel(n) }))}
        />
      </div>
      <p className="sr-only" aria-live="polite">Prices now shown for {screensLabel(devices)}.</p>
      <div className={`ptable${switching ? ' is-switching' : ''}`} style={{ '--rows': rows.length + 3 }}>
        <div className="ptable__legend" aria-hidden="true">
          <div className="ptable__head" />
          <div className="ptable__money"><span>Price</span></div>
          {rows.map((r) => (
            <div key={r.id} className="ptable__cell">{r.label}</div>
          ))}
          <div className="ptable__actions" />
        </div>
        {durations.map((d) => (
          <PlanColumn
            key={d.id}
            duration={d}
            devices={devices}
            rows={rows}
            highlighted={pricingConfig.highlightedDuration === d.id}
            badge={pricingConfig.badges[d.id]}
            heading={planHeading}
          />
        ))}
      </div>
      <div className="ptable__included">
        <p className="ptable__included-title">Included with every NovaStar IPTV plan</p>
        <ul>
          {features.map((f) => (
            <li key={f.text}><Icon name="check" /> {f.text}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
