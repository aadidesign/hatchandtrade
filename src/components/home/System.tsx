'use client';
import Image from 'next/image';
import Reveal from '@/components/ui/Reveal';
import { pillars } from '@/lib/content';

const tops = ['top-24', 'top-32', 'top-40'];
const z = ['z-10', 'z-20', 'z-30'];

export default function System() {
  return (
    <section id="system" className="bg-cream py-24 md:py-32">
      <div className="max-w-[1340px] mx-auto px-6 md:px-8">
        <Reveal>
          <div className="flex items-center gap-3 mb-8">
            <span className="w-2.5 h-2.5 bg-orange rounded-[3px]" />
            <span className="font-mono text-xs uppercase tracking-widest">Our proven system</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-light tracking-tight max-w-3xl leading-[1.05] mb-6">
            We don’t believe in luck, we believe in <span className="italic text-orange">systems</span>
          </h2>
          <p className="text-ink/65 text-lg max-w-xl mb-20">
            The EtsyBoostPro framework combines data-driven SEO, keyword targeting, and conversion psychology to help your
            shop thrive in the world’s most competitive handmade marketplace.
          </p>
        </Reveal>

        <div className="flex flex-col gap-8 max-w-5xl mx-auto pb-10">
          {pillars.map((p, i) => (
            <div
              key={p.n}
              className={`sticky ${tops[i]} ${z[i]} ${p.tint} rounded-[28px] p-8 md:p-12 flex flex-col md:flex-row gap-10 shadow-xl border border-white/50 group`}
            >
              <div className="w-full md:w-1/2 flex flex-col justify-between">
                <div className="flex items-center gap-5">
                  <span className="font-display text-4xl font-light text-ink/40">{p.n}</span>
                  <h3 className="text-2xl md:text-4xl font-medium tracking-tight">{p.title}</h3>
                </div>
                <p className="mt-10 md:mt-0 text-ink/80 text-lg leading-relaxed max-w-sm">{p.body}</p>
              </div>
              <div className="w-full md:w-1/2">
                <div className="relative h-[240px] md:h-[360px] rounded-2xl overflow-hidden shadow-sm">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    className="object-cover group-hover:scale-[1.04] transition-transform duration-700"
                    sizes="(max-width:768px) 100vw, 40vw"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
