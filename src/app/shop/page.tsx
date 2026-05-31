'use client';
import { useMemo, useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { products, categories } from '@/lib/content';

export default function ShopPage() {
  const [cat, setCat] = useState('all-products');
  const [maxPrice, setMaxPrice] = useState(99);

  const filtered = useMemo(
    () => products.filter((p) => p.categories.includes(cat) && (p.salePrice ?? p.price) <= maxPrice),
    [cat, maxPrice]
  );

  return (
    <section className="pt-36 md:pt-44 pb-24 bg-cream min-h-screen">
      <div className="max-w-[1340px] mx-auto px-6 md:px-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-2.5 h-2.5 bg-orange rounded-[3px]" />
          <span className="font-mono text-xs uppercase tracking-widest">The toolkit</span>
        </div>
        <h1 className="font-display text-5xl md:text-7xl font-light tracking-tight leading-[1.02]">
          Shop <span className="italic text-orange">EtsyBoostPro</span>
        </h1>
        <p className="mt-6 text-ink/70 text-lg max-w-2xl">
          Done-for-you optimizations, audits, and systems, practical fixes for what happens after the click. All prices
          include VAT.
        </p>

        {/* Filters */}
        <div className="mt-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-y border-ink/10 py-5">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.slug}
                onClick={() => setCat(c.slug)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  cat === c.slug ? 'bg-ink text-cream' : 'bg-white border border-ink/10 hover:border-orange hover:text-orange'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4 min-w-[240px]">
            <span className="font-mono text-xs uppercase tracking-widest text-ink/55 whitespace-nowrap">Max €{maxPrice}</span>
            <input
              type="range"
              min={0}
              max={99}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="flex-1 accent-orange"
            />
          </div>
        </div>

        <p className="mt-6 text-ink/50 text-sm">{filtered.length} {filtered.length === 1 ? 'product' : 'products'}</p>

        {filtered.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        ) : (
          <div className="mt-16 text-center py-20 bg-white rounded-[24px] border border-ink/5">
            <p className="font-display text-2xl mb-2">No products here yet…</p>
            <p className="text-ink/55">In the meantime, choose a different category to continue shopping.</p>
          </div>
        )}
      </div>
    </section>
  );
}
