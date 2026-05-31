'use client';
import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/content';

export default function Products() {
  return (
    <section id="shop" className="bg-cream py-24 md:py-32">
      <div className="max-w-[1340px] mx-auto px-6 md:px-8">
        <Reveal>
          <div className="flex items-center gap-3 mb-8">
            <span className="w-2.5 h-2.5 bg-orange rounded-[3px]" />
            <span className="font-mono text-xs uppercase tracking-widest">The toolkit</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <h2 className="font-display text-4xl md:text-6xl font-light tracking-tight max-w-2xl leading-[1.05]">
              Practical fixes for what happens <span className="italic text-orange">after the click</span>
            </h2>
            <Link
              href="/shop"
              className="shrink-0 bg-ink text-cream rounded-full px-6 py-3.5 text-sm font-semibold hover:bg-orange transition self-start"
            >
              View all products
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
