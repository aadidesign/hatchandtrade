import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { products, formatPrice } from '@/lib/content';
import AddToCartButton from '@/components/AddToCartButton';
import ProductCard from '@/components/ProductCard';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = products.find((x) => x.slug === params.slug);
  if (!p) return { title: 'Product not found | Hatch & Trade' };
  return { title: `${p.name} | Hatch & Trade`, description: p.short };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) notFound();
  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);
  const price = product.salePrice ?? product.price;

  return (
    <>
      <section className="pt-32 md:pt-40 pb-20 bg-cream">
        <div className="max-w-[1340px] mx-auto px-6 md:px-8">
          <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-ink/55 hover:text-orange transition mb-8">
            <span>←</span> Back to shop
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div className="lg:sticky lg:top-28">
              <div className="relative aspect-square rounded-[28px] overflow-hidden border border-ink/5 shadow-xl bg-sand">
                <Image src={product.image} alt={product.name} fill className="object-cover" sizes="(max-width:1024px) 100vw, 600px" priority />
                {product.badge && (
                  <span className="absolute top-5 left-5 glass rounded-full px-4 py-1.5 text-xs font-semibold font-mono uppercase tracking-wide">
                    {product.badge}
                  </span>
                )}
              </div>
            </div>

            <div>
              <h1 className="font-display text-4xl md:text-5xl font-light tracking-tight leading-[1.05]">{product.name}</h1>
              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-display text-4xl text-orange">{formatPrice(price)}</span>
                {product.salePrice != null && (
                  <span className="text-ink/40 line-through text-xl">{formatPrice(product.price)}</span>
                )}
                <span className="font-mono text-xs text-ink/45 uppercase tracking-wide">incl. VAT</span>
              </div>

              <p className="mt-7 text-ink/75 text-lg leading-relaxed">{product.intro}</p>

              <div className="mt-8">
                <h3 className="font-mono text-xs uppercase tracking-widest text-ink/55 mb-4">What’s inside</h3>
                <ul className="space-y-3">
                  {product.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-ink/80">
                      <span className="text-orange mt-1 shrink-0">✦</span>
                      <span className="leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 bg-white rounded-2xl p-6 border border-ink/5">
                <h3 className="font-mono text-xs uppercase tracking-widest text-ink/55 mb-4">Best for Etsy sellers who want</h3>
                <div className="flex flex-wrap gap-2">
                  {product.bestFor.map((b) => (
                    <span key={b} className="bg-sand rounded-full px-4 py-2 text-sm text-ink/75">
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-9">
                <AddToCartButton product={product} />
                <p className="mt-4 text-sm text-ink/50">
                  Secure checkout via Wix Payments · Digital delivery by email · One free revision within 5 days.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24 bg-cream">
        <div className="max-w-[1340px] mx-auto px-6 md:px-8">
          <h2 className="font-display text-3xl md:text-4xl font-light tracking-tight mb-10">You might also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
