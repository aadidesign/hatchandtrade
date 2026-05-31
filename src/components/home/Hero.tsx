'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { brand } from '@/lib/content';
import RankClimb from './RankClimb';

const marqueeImgs = [
  { src: '/assets/hero-etsy.png', alt: 'Etsy shop on a laptop' },
  { src: '/assets/dashboard.png', alt: 'EtsyBoostPro optimization dashboard' },
  { src: '/assets/shop-tune.jpg', alt: 'Shop tuning and keyword work' },
  { src: '/assets/lifestyle.webp', alt: 'Independent seller at work' },
  { src: '/assets/seller.jpg', alt: 'Etsy seller packing orders' },
];

const word = {
  hidden: { y: '110%' },
  show: (i: number) => ({ y: 0, transition: { delay: 0.15 + i * 0.07, duration: 0.85, ease: [0.16, 1, 0.3, 1] } }),
};

function Line({ children, start = 0 }: { children: string; start?: number }) {
  return (
    <span className="block overflow-hidden">
      <span className="flex flex-wrap gap-x-[0.26em]">
        {children.split(' ').map((w, i) => (
          <span key={i} className="inline-block overflow-hidden">
            <motion.span variants={word} initial="hidden" animate="show" custom={start + i} className="inline-block">
              {w}
            </motion.span>
          </span>
        ))}
      </span>
    </span>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 md:pt-32 pb-10">
      {/* soft gradient mesh background, no 3D */}
      <div className="absolute inset-0 -z-10 bg-cream">
        <div className="absolute -top-24 -left-24 w-[42rem] h-[42rem] rounded-full bg-orange/15 blur-[120px] animate-float" />
        <div className="absolute top-1/3 -right-32 w-[38rem] h-[38rem] rounded-full bg-clay/40 blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-[30rem] h-[30rem] rounded-full bg-card-moss/60 blur-[130px]" />
      </div>

      <div className="max-w-[1340px] mx-auto px-6 md:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center min-h-[78vh]">
          {/* Left: copy */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-white/70 border border-white/70 backdrop-blur rounded-full px-4 py-2 mb-7"
            >
              <span className="w-2 h-2 rounded-full bg-orange animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-widest text-ink/70">EtsyBoostPro by Hatch &amp; Trade</span>
            </motion.div>

            <h1 className="font-display font-light tracking-tight leading-[0.98] text-[clamp(2.6rem,5.5vw,4.8rem)]">
              <Line start={0}>Boost your Etsy shop</Line>
              <span className="block overflow-hidden">
                <motion.span variants={word} initial="hidden" animate="show" custom={5} className="inline-block">
                  with smarter <span className="italic text-orange">SEO</span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-6 text-ink/75 max-w-lg text-lg leading-relaxed"
            >
              {brand.sub}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.72, duration: 0.8 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link
                href="/shop"
                className="group bg-ink text-cream rounded-full pl-6 pr-2 py-2 flex items-center gap-3 font-semibold hover:bg-orange transition-colors"
              >
                Get Started
                <span className="w-9 h-9 rounded-full bg-cream/15 grid place-items-center group-hover:bg-white/20 transition">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </Link>
              <Link
                href="/product/first-screen-risk-scan"
                className="bg-white/70 border border-white/70 backdrop-blur rounded-full px-6 py-3.5 font-medium hover:text-orange transition"
              >
                Free 5 minute Risk Scan
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.95, duration: 0.9 }}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink/55"
            >
              <span className="font-display italic text-2xl text-orange">{brand.promise}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.05, duration: 0.9 }}
              className="mt-6 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] uppercase tracking-widest text-ink/45"
            >
              <span>24-36h Shop Read</span>
              <span className="text-orange">/</span>
              <span>7 day clarity guarantee</span>
              <span className="text-orange">/</span>
              <span>1 free revision</span>
            </motion.div>
          </div>

          {/* Right: animated ranking climb */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <RankClimb />
          </motion.div>
        </div>
      </div>

      {/* Image marquee */}
      <div className="mt-14 md:mt-16 w-full overflow-hidden">
        <div className="flex gap-5 w-max animate-marquee-slow">
          {[...marqueeImgs, ...marqueeImgs, ...marqueeImgs].map((m, i) => (
            <div
              key={i}
              className="relative w-[180px] h-[130px] md:w-[270px] md:h-[185px] shrink-0 rounded-2xl overflow-hidden border border-ink/10 shadow-sm bg-sand"
            >
              <Image src={m.src} alt={m.alt} fill className="object-cover" sizes="270px" />
              <div className="absolute inset-0 bg-ink/5" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
