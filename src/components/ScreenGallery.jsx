'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { screenFilters, screens, screenSize } from '@/data/content';

/** Crop shapes, cycled so the masonry columns get a staggered rhythm. */
const SHAPES = ['wide', 'tall', 'mid', 'mid', 'wide', 'tall'];

/**
 * "Nebula" masonry of real player screenshots: filter chips, then three
 * staggered columns of captures (a swipe rail on phones). Every capture opens
 * a full-size lightbox with previous/next arrows, arrow keys and Esc.
 */
export default function ScreenGallery() {
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef(null);

  const items = filter === 'all' ? screens : screens.filter((s) => s.cat === filter);
  const count = items.length;
  const current = items[index] || items[0];
  const [w, h] = screenSize(current.image);

  const go = useCallback((dir) => setIndex((i) => (i + dir + count) % count), [count]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <div className="nebula">
      <div className="nebula__filters" role="group" aria-label="Filter the screenshots">
        {screenFilters.map((f) => {
          const n = f.id === 'all' ? screens.length : screens.filter((s) => s.cat === f.id).length;
          return (
            <button
              key={f.id}
              type="button"
              className={`chip${filter === f.id ? ' chip--active' : ''}`}
              aria-pressed={filter === f.id}
              onClick={() => { setFilter(f.id); setIndex(0); }}
            >
              {f.label} <span className="chip__count">{n}</span>
            </button>
          );
        })}
      </div>

      <ul className="nebula__grid" key={filter} aria-label="Player screenshots">
        {items.map((s, i) => {
          const [sw, sh] = screenSize(s.image);
          return (
            <li key={s.id} style={{ '--i': i }} data-shape={SHAPES[i % SHAPES.length]}>
              <article className="capture">
                <button type="button" className="capture__media" onClick={() => { setIndex(i); setOpen(true); }} aria-label={`Open full-size preview: ${s.title}`}>
                  <Image src={s.image} alt={`NovaStar IPTV player screenshot: ${s.title}`} width={sw} height={sh} sizes="(max-width: 640px) 84vw, (max-width: 1100px) 50vw, 390px" loading="lazy" unoptimized />
                  <span className="capture__tag">{s.tag}</span>
                  <span className="capture__zoom" aria-hidden="true">Click to preview →</span>
                </button>
                <div className="capture__body">
                  <p className="capture__title">{s.title}</p>
                  <p className="capture__text">{s.text}</p>
                  <span className="capture__real"><Icon name="check" /> Real player screenshot</span>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
      <p className="nebula__note">Tap any capture to open it full size, then use the arrows to move through the set.</p>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current ? current.title : 'Screenshot preview'}
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === dialogRef.current) setOpen(false); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
      >
        {open && current && (
          <figure className="lightbox__inner">
            <Image src={current.image} alt={`NovaStar IPTV player screenshot: ${current.title}`} width={w} height={h} unoptimized />
            <figcaption><strong>{current.title}</strong> — {current.text} <span className="lightbox__count">{index + 1} / {count}</span></figcaption>
            <button type="button" className="lightbox__close" onClick={() => setOpen(false)} aria-label="Close preview"><Icon name="close" /></button>
            {count > 1 && (
              <>
                <button type="button" className="lightbox__arrow lightbox__arrow--prev" onClick={() => go(-1)} aria-label="Previous screenshot"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
                <button type="button" className="lightbox__arrow lightbox__arrow--next" onClick={() => go(1)} aria-label="Next screenshot"><Icon name="arrow" /></button>
              </>
            )}
          </figure>
        )}
      </dialog>
    </div>
  );
}
