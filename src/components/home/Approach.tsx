'use client';
import Reveal from '@/components/ui/Reveal';
import { approach } from '@/lib/content';

export default function Approach() {
  return (
    <section className="bg-sand py-24 md:py-32">
      <div className="max-w-[1340px] mx-auto px-6 md:px-8">
        <Reveal>
          <div className="flex items-center gap-3 mb-8">
            <span className="w-2.5 h-2.5 bg-orange rounded-[3px]" />
            <span className="font-mono text-xs uppercase tracking-widest">Why choose us</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-light tracking-tight max-w-3xl leading-[1.05] mb-4">
            Etsy gives you the tools, <span className="italic text-orange">Hatch &amp; Trade does the work</span>
          </h2>
          <p className="text-ink/65 text-lg max-w-2xl mb-16">
            We don’t just give you advice, we deliver ready-to-use optimizations, audits, and systems that save you hours
            of work and weeks of trial and error.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {approach.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.08}>
              <div className="group bg-white rounded-[24px] p-8 md:p-10 border border-ink/5 hover:border-orange/30 h-full transition-colors">
                <div className="flex items-start gap-5">
                  <span className="font-mono text-sm text-orange mt-2">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-2xl md:text-3xl font-medium tracking-tight mb-3 group-hover:text-orange transition-colors">
                      {a.title}
                    </h3>
                    <p className="text-ink/70 leading-relaxed">{a.body}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
