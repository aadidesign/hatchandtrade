'use client';
import Reveal from '@/components/ui/Reveal';
import { included, addOns } from '@/lib/content';

export default function Included() {
  return (
    <section className="bg-ink text-cream py-24 md:py-32">
      <div className="max-w-[1340px] mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <Reveal>
            <div className="flex items-center gap-3 mb-8">
              <span className="w-2.5 h-2.5 bg-orange rounded-[3px]" />
              <span className="font-mono text-xs uppercase tracking-widest text-cream/60">Every EtsyBoostPro package</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-light tracking-tight leading-[1.08]">
              What’s included, <span className="italic text-orange">every time</span>
            </h2>
          </Reveal>
          <ul className="mt-10 space-y-1">
            {included.map((item, i) => (
              <Reveal key={item} delay={i * 0.06}>
                <li className="group flex items-center justify-between py-5 border-b border-cream/10 hover:border-orange/40 transition-colors">
                  <span className="text-xl md:text-2xl font-display font-light group-hover:text-orange transition-colors">
                    {item}
                  </span>
                  <span className="font-mono text-xs text-cream/40">0{i + 1}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="lg:pl-10">
          <Reveal delay={0.1}>
            <div className="glass-dark rounded-[28px] p-8 md:p-10">
              <span className="font-mono text-xs uppercase tracking-widest text-orange">Optional add-ons</span>
              <div className="mt-8 space-y-4">
                {addOns.map((a) => (
                  <div key={a.title} className="flex gap-4 bg-white/[0.04] rounded-2xl p-5 border border-white/10">
                    <span className="text-orange text-2xl leading-none">+</span>
                    <div>
                      <h4 className="font-semibold text-lg">{a.title}</h4>
                      <p className="text-cream/60 text-sm mt-1 leading-relaxed">{a.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
