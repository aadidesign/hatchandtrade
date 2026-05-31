'use client';
import Reveal from '@/components/ui/Reveal';
import { trustStats } from '@/lib/content';

export default function Problem() {
  return (
    <section id="overview" className="bg-ink text-cream py-28 md:py-36 rounded-t-[36px] -mt-6 relative">
      <div className="max-w-[1340px] mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-14 xl:gap-20">
          <div className="xl:col-span-5">
            <Reveal>
              <div className="flex items-center gap-3 mb-8">
                <span className="w-2.5 h-2.5 bg-orange rounded-[3px]" />
                <span className="font-mono text-xs uppercase tracking-widest text-cream/60">The problem</span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-light leading-[1.08] tracking-tight">
                Why most Etsy shops struggle to get <span className="italic text-orange">found</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 text-cream/70 text-lg leading-relaxed max-w-md">
                Thousands of sellers compete in the same space, and only those who understand SEO, keywords, and algorithms
                break through. Without optimization, your amazing products get buried, fewer clicks, fewer sales, and growing
                frustration.
              </p>
              <p className="mt-5 text-cream/70 text-lg leading-relaxed max-w-md">
                The good news: you don’t have to figure it out alone. Hatch &amp; Trade does the heavy lifting, helping your
                shop rise above the noise with smarter, data-driven visibility tools like EtsyBoostPro.
              </p>
            </Reveal>
          </div>

          <div className="xl:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-5">
            {trustStats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="group bg-white/[0.03] border border-white/10 hover:border-orange/40 rounded-3xl p-8 md:p-9 h-full min-h-[230px] flex flex-col justify-between transition-colors">
                  <div className="font-mono text-xs uppercase tracking-widest text-cream/50">{s.label}</div>
                  <div>
                    <div className="font-display text-6xl md:text-7xl font-light tracking-tight flex items-baseline gap-2 group-hover:-translate-y-1 transition-transform duration-500">
                      {s.value}
                      <span className="font-sans text-2xl text-orange">{s.suffix}</span>
                    </div>
                    <p className="text-cream/55 text-sm mt-4 leading-relaxed">{s.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
