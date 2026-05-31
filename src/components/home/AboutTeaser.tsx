'use client';
import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';

export default function AboutTeaser() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="max-w-[1340px] mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden shadow-2xl border border-white/60">
                <Image src="/assets/founder-jared.jpg" alt="Jared Hournbuckle, founder of Hatch & Trade" fill className="object-cover" sizes="(max-width:1024px) 100vw, 460px" />
              </div>
              <div className="absolute -bottom-5 -right-3 md:-right-6 glass rounded-2xl px-6 py-4 shadow-lg">
                <p className="font-display text-xl">Jared Hournbuckle</p>
                <p className="font-mono text-xs uppercase tracking-widest text-ink/55 mt-1">Founder · Hatch &amp; Trade</p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-3 mb-8">
                <span className="w-2.5 h-2.5 bg-orange rounded-[3px]" />
                <span className="font-mono text-xs uppercase tracking-widest">From the founder</span>
              </div>
              <h2 className="font-display text-3xl md:text-[42px] font-light tracking-tight leading-[1.12]">
                “I started this because I know how frustrating it is to watch great products get buried in Etsy’s search
                results. I’ve been there, and I wanted to build something that actually <span className="italic text-orange">works</span>.”
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 text-ink/70 text-lg leading-relaxed max-w-xl">
                Everything is built with strategy, not shortcuts, a mix of AI-powered optimization and real marketing
                experience shaped by years of helping small businesses grow. When you work with Hatch &amp; Trade, you’re not
                dealing with a big agency, just someone who cares about honest results, clean systems, and helping you focus
                on what you love creating.
              </p>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 font-semibold hover:text-orange transition group"
              >
                Read our story
                <span className="text-orange group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
