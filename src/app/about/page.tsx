import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import { approach } from '@/lib/content';

export const metadata: Metadata = {
  title: 'About Hatch & Trade | Etsy SEO Experts & Shop Growth System',
  description:
    'Hatch & Trade was founded to help independent sellers thrive online. Meet Jared Hournbuckle and the story behind EtsyBoostPro.',
};

const story = [
  {
    icon: '🌱',
    title: 'Our Story',
    body: 'Hatch & Trade was founded with one clear purpose, to help independent sellers thrive online. Our flagship product, EtsyBoostPro, was born from a simple truth: too many talented Etsy sellers get buried in the noise. The giants dominate SEO, while small shops, the underdogs, struggle to be seen. I know that frustration because I lived it while building my own online business. That’s why I created EtsyBoostPro: to give small sellers the visibility they deserve.',
  },
  {
    icon: '🤖',
    title: 'The AI Advantage',
    body: 'What sets us apart is the way we combine proven SEO strategies with AI-powered insights. By analyzing trends, search patterns, and buyer behavior in real time, we create listing optimizations that reflect what’s working today, not last year. The result? Smarter keywords, stronger titles, and descriptions designed to convert. It’s modern strategy made simple, a competitive edge that keeps your shop ahead of the curve.',
  },
  {
    icon: '🎯',
    title: 'Our Approach',
    body: 'No fluff. No one-size-fits-all templates. Every seller gets personalized support and a process built around their goals. Whether you’re launching your first listing or scaling a fast-growing shop, our work is human-driven and data-backed, focused on results that actually matter. Think of it as a partnership where we handle the SEO strategy, so you can focus on creating what you love.',
  },
  {
    icon: '🌟',
    title: 'Our Vision',
    body: 'Creativity should never be hidden in the shadows of poor SEO. Our mission is simple: help Etsy sellers get found, get clicks, and get sales. With EtsyBoostPro, your products have the chance to shine in front of the buyers who are already looking for them, and with Hatch & Trade, you gain a trusted partner who understands what it takes to grow sustainably.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-36 md:pt-44 pb-16 bg-cream">
        <div className="max-w-[1340px] mx-auto px-6 md:px-8">
          <Reveal>
            <div className="flex items-center gap-3 mb-8">
              <span className="w-2.5 h-2.5 bg-orange rounded-[3px]" />
              <span className="font-mono text-xs uppercase tracking-widest">About Hatch &amp; Trade</span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-light tracking-tight leading-[1.02] max-w-4xl">
              Freedom to create. <span className="italic text-orange">Power to grow.</span>
            </h1>
            <p className="mt-8 text-ink/70 text-xl max-w-2xl leading-relaxed">
              “Etsy gives you the tools, Hatch &amp; Trade does the work.” We exist for the busy Etsy seller who doesn’t
              have the time or energy to learn SEO, craft replies, or audit their shop.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Story grid */}
      <section className="py-16 md:py-20 bg-cream">
        <div className="max-w-[1340px] mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {story.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="bg-white rounded-[24px] p-8 md:p-10 border border-ink/5 h-full">
                <div className="text-3xl mb-5">{s.icon}</div>
                <h2 className="font-display text-2xl md:text-3xl font-medium mb-4">{s.title}</h2>
                <p className="text-ink/70 leading-relaxed">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why choose / approach */}
      <section className="py-20 md:py-28 bg-ink text-cream">
        <div className="max-w-[1340px] mx-auto px-6 md:px-8">
          <Reveal>
            <h2 className="font-display text-3xl md:text-5xl font-light tracking-tight max-w-3xl leading-[1.1] mb-6">
              We don’t just give advice, we deliver <span className="italic text-orange">ready-to-use</span> systems
            </h2>
            <p className="text-cream/65 text-lg max-w-2xl mb-14">
              Hatch &amp; Trade turns Etsy’s suggestions into action, so you can focus on creating, while we handle the growth.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {approach.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.07}>
                <div className="bg-white/[0.04] border border-white/10 rounded-[24px] p-8 md:p-9 h-full hover:border-orange/40 transition-colors">
                  <h3 className="font-display text-2xl font-medium mb-3 text-orange">{a.title}</h3>
                  <p className="text-cream/70 leading-relaxed">{a.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-[1340px] mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden shadow-2xl border border-white/60">
              <Image src="/assets/founder-jared.jpg" alt="Jared Hournbuckle" fill className="object-cover" sizes="(max-width:1024px) 100vw, 460px" />
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal>
              <span className="font-mono text-xs uppercase tracking-widest text-ink/55">From the founder</span>
              <h2 className="font-display text-3xl md:text-5xl font-light tracking-tight leading-[1.08] mt-5">
                Hi, I’m Jared Hournbuckle.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-6 space-y-4 text-ink/70 text-lg leading-relaxed max-w-2xl">
                <p>
                  I’m the founder of Hatch &amp; Trade, the small creative studio behind EtsyBoostPro. I started this because
                  I know how frustrating it can be to pour time, money, and energy into a shop, only to watch great products
                  get buried in Etsy’s search results. I’ve been there, and I wanted to build something that actually works.
                </p>
                <p>
                  EtsyBoostPro is a focused system that helps sellers rank higher, attract the right customers, and finally
                  see results that feel worth the effort. Everything is built with strategy, not shortcuts, a mix of
                  AI-powered optimization and real marketing experience shaped by years of helping small businesses grow.
                </p>
                <p>
                  My goal is simple: make things easier for independent sellers who want clarity, not clutter. When you work
                  with Hatch &amp; Trade, you’re not dealing with a big agency, just someone who cares about honest results,
                  clean systems, and helping you focus on what you love creating.
                </p>
              </div>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/shop" className="bg-ink text-cream rounded-full px-6 py-3.5 font-semibold hover:bg-orange transition">
                  Explore EtsyBoostPro
                </Link>
                <Link href="/contact" className="border border-ink/20 rounded-full px-6 py-3.5 font-medium hover:border-orange hover:text-orange transition">
                  Get in touch
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
