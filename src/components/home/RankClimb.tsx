'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useInView, useMotionValue, animate } from 'framer-motion';

type Row = { id: string; title: string; thumb: string; favs: string };

// Illustrative search results for the product visual. The highlighted row is "your shop".
const COMPETITORS: Row[] = [
  { id: 'c1', title: 'Minimalist ceramic mug, matte glaze', thumb: '/assets/product-clicks.jpg', favs: '1.2k' },
  { id: 'c2', title: 'Hand poured soy candle, amber jar', thumb: '/assets/product-copy-pack.jpg', favs: '864' },
  { id: 'c3', title: 'Custom name necklace, gold fill', thumb: '/assets/product-post-purchase.jpg', favs: '2.4k' },
  { id: 'c4', title: 'Linen apron, stonewashed natural', thumb: '/assets/product-risk-scan.jpg', favs: '430' },
];
const YOURS: Row = { id: 'you', title: 'Your shop, optimized with EtsyBoostPro', thumb: '/assets/product-bundle.png', favs: '3.1k' };

function CountUp({ to, duration = 1.4 }: { to: number; duration?: number }) {
  const mv = useMotionValue(0);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const controls = animate(mv, to, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setVal(Math.round(v)) });
    return controls.stop;
  }, [to, duration, mv]);
  return <>{val.toLocaleString('en-US')}</>;
}

export default function RankClimb() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: '-15%' });
  const [ranked, setRanked] = useState(false);
  const [query, setQuery] = useState('');
  const fullQuery = 'personalized name necklace';

  // typing effect
  useEffect(() => {
    if (!inView) return;
    let i = 0;
    setQuery('');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setQuery(fullQuery); setRanked(true); return; }
    const type = setInterval(() => {
      i++;
      setQuery(fullQuery.slice(0, i));
      if (i >= fullQuery.length) clearInterval(type);
    }, 55);
    setRanked(false);
    const climb = setTimeout(() => setRanked(true), 1900);
    const loop = setInterval(() => { setRanked(false); setTimeout(() => setRanked(true), 1400); }, 8000);
    return () => { clearInterval(type); clearTimeout(climb); clearInterval(loop); };
  }, [inView]);

  const rows = ranked ? [YOURS, ...COMPETITORS] : [...COMPETITORS, YOURS];

  return (
    <div ref={ref} className="relative w-full max-w-[520px] mx-auto">
      {/* floating accent chips */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-4 md:-left-8 top-20 z-20 glass rounded-2xl px-4 py-3 shadow-lg"
      >
        <p className="font-mono text-[10px] uppercase tracking-widest text-ink/50">Ranking</p>
        <p className="font-display text-2xl leading-none mt-1">
          {ranked ? 'Page 1' : 'Page 4'}
        </p>
      </motion.div>
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-3 md:-right-8 bottom-24 z-20 glass rounded-2xl px-4 py-3 shadow-lg"
      >
        <p className="font-mono text-[10px] uppercase tracking-widest text-ink/50">Quality score</p>
        <p className="font-display text-2xl leading-none mt-1 text-orange">★ 4.9</p>
      </motion.div>

      {/* search card */}
      <div className="relative z-10 bg-white rounded-[26px] border border-ink/10 shadow-2xl overflow-hidden">
        <div className="px-5 pt-5 pb-4 border-b border-ink/5">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2.5 h-2.5 rounded-full bg-orange" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-ink/45">Etsy search preview</span>
          </div>
          <div className="flex items-center gap-3 bg-cream rounded-full px-4 py-3">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-ink/40 shrink-0">
              <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" />
            </svg>
            <span className="text-sm text-ink/80 truncate">
              {query}
              <span className="inline-block w-px h-4 align-middle bg-ink/50 ml-0.5 animate-pulse" />
            </span>
          </div>
        </div>

        <div className="p-3 space-y-2">
          {rows.map((r, idx) => {
            const isYou = r.id === 'you';
            return (
              <motion.div
                layout
                key={r.id}
                transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                className={`flex items-center gap-3 rounded-2xl p-2.5 border ${
                  isYou
                    ? 'bg-orange-50 border-orange/40 shadow-sm'
                    : 'bg-white border-transparent opacity-70'
                }`}
              >
                <span className={`w-6 text-center font-mono text-xs ${isYou ? 'text-orange font-bold' : 'text-ink/40'}`}>
                  {idx + 1}
                </span>
                <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-sand shrink-0">
                  <Image src={r.thumb} alt="" fill className="object-cover" sizes="48px" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm leading-tight truncate ${isYou ? 'font-semibold text-ink' : 'text-ink/70'}`}>
                    {r.title}
                  </p>
                  <p className="text-[11px] text-ink/40 mt-0.5 flex items-center gap-1">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" className={isYou ? 'text-orange' : 'text-ink/30'}>
                      <path d="M12 21s-7.5-4.6-10-9.3C.6 8.5 2 5 5.3 5 7.3 5 9 6.3 12 9c3-2.7 4.7-4 6.7-4C22 5 23.4 8.5 22 11.7 19.5 16.4 12 21 12 21Z" />
                    </svg>
                    {r.favs} favorites
                  </p>
                </div>
                {isYou && ranked && (
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="font-mono text-[10px] uppercase tracking-wide bg-orange text-white rounded-full px-2.5 py-1 shrink-0"
                  >
                    Top result
                  </motion.span>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* stat strip */}
        <div className="grid grid-cols-3 border-t border-ink/5 divide-x divide-ink/5">
          {[
            { label: 'Views', to: 2480 },
            { label: 'Favorites', to: 312 },
            { label: 'Orders', to: 47 },
          ].map((s) => (
            <div key={s.label} className="px-3 py-4 text-center">
              <p className="font-display text-2xl leading-none">{ranked ? <CountUp to={s.to} /> : '0'}</p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-ink/45 mt-1.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
