'use client';
import Link from 'next/link';
import Image from 'next/image';
import Reveal from '@/components/ui/Reveal';

export default function CTA() {
  return (
    <section className="bg-cream pb-8 pt-4">
      <div className="max-w-[1340px] mx-auto px-6 md:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px] bg-ink text-cream px-7 py-16 md:px-20 md:py-28 text-center">
            <Image
              src="/assets/lifestyle.webp"
              alt=""
              fill
              className="object-cover opacity-20 mix-blend-luminosity"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/50" />
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[420px] h-[420px] rounded-full bg-orange/25 blur-3xl" />
            <div className="relative">
              <span className="font-mono text-xs uppercase tracking-widest text-orange">Ready to see real results?</span>
              <h2 className="mt-6 font-display text-4xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.02] max-w-4xl mx-auto">
                Your Etsy success story starts with one <span className="italic text-orange">smart move</span>
              </h2>
              <p className="mt-7 text-cream/70 text-lg max-w-xl mx-auto leading-relaxed">
                With EtsyBoostPro by Hatch &amp; Trade, every click, keyword, and sale works together to grow your brand with
                strategy, not stress.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/shop"
                  className="group bg-orange text-white rounded-full pl-7 pr-2 py-2 flex items-center gap-3 font-semibold hover:bg-orange-600 transition-colors"
                >
                  Get Started
                  <span className="w-9 h-9 rounded-full bg-white/20 grid place-items-center group-hover:translate-x-0.5 transition">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </Link>
                <Link href="/contact" className="glass-dark rounded-full px-7 py-3.5 font-medium hover:text-orange transition">
                  Talk to us
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
