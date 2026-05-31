'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '@/lib/cart';
import { formatPrice } from '@/lib/content';

export default function CartPage() {
  const { items, remove, setQty, total, count, clear } = useCart();
  const [placed, setPlaced] = useState(false);

  if (placed) {
    return (
      <section className="pt-40 pb-32 bg-cream min-h-screen">
        <div className="max-w-xl mx-auto px-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-orange/15 text-orange grid place-items-center mx-auto mb-6 text-3xl">✓</div>
          <h1 className="font-display text-4xl font-light tracking-tight">Thank you!</h1>
          <p className="mt-4 text-ink/70 leading-relaxed">
            This is a demo checkout. On the live site, payment is processed securely via Wix Payments and your digital
            products are delivered by email within 24-48 hours. We’ll be in touch at the address you used to order.
          </p>
          <Link href="/shop" className="mt-8 inline-block bg-ink text-cream rounded-full px-6 py-3.5 font-semibold hover:bg-orange transition">
            Continue shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-36 md:pt-44 pb-24 bg-cream min-h-screen">
      <div className="max-w-[1340px] mx-auto px-6 md:px-8">
        <h1 className="font-display text-5xl md:text-6xl font-light tracking-tight mb-12">
          Your <span className="italic text-orange">cart</span>
        </h1>

        {items.length === 0 ? (
          <div className="bg-white rounded-[24px] border border-ink/5 p-12 md:p-20 text-center">
            <p className="font-display text-2xl mb-3">Your cart is empty</p>
            <p className="text-ink/55 mb-8">Find the fix for what happens after the click.</p>
            <Link href="/shop" className="bg-ink text-cream rounded-full px-6 py-3.5 font-semibold hover:bg-orange transition">
              Browse products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {items.map((i) => (
                <div key={i.slug} className="flex gap-5 bg-white rounded-2xl p-4 md:p-5 border border-ink/5">
                  <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-xl overflow-hidden bg-sand shrink-0">
                    <Image src={i.image} alt={i.name} fill className="object-cover" sizes="112px" />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <Link href={`/product/${i.slug}`} className="font-display text-lg md:text-xl hover:text-orange transition leading-snug">
                        {i.name}
                      </Link>
                      <p className="text-orange font-semibold mt-1">{formatPrice(i.price)}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-ink/15 rounded-full">
                        <button onClick={() => setQty(i.slug, i.qty - 1)} className="w-8 h-8 grid place-items-center hover:text-orange">−</button>
                        <span className="w-8 text-center text-sm">{i.qty}</span>
                        <button onClick={() => setQty(i.slug, i.qty + 1)} className="w-8 h-8 grid place-items-center hover:text-orange">+</button>
                      </div>
                      <button onClick={() => remove(i.slug)} className="text-sm text-ink/50 hover:text-orange underline">
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <button onClick={clear} className="text-sm text-ink/45 hover:text-orange">Clear cart</button>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-ink text-cream rounded-[24px] p-7 lg:sticky lg:top-28">
                <h2 className="font-display text-2xl mb-6">Order summary</h2>
                <div className="space-y-3 text-cream/75 text-sm border-b border-cream/10 pb-5">
                  <div className="flex justify-between"><span>Items ({count})</span><span>{formatPrice(total)}</span></div>
                  <div className="flex justify-between"><span>VAT</span><span>Included</span></div>
                  <div className="flex justify-between"><span>Delivery</span><span>Digital · by email</span></div>
                </div>
                <div className="flex justify-between items-baseline py-5">
                  <span className="font-medium">Total</span>
                  <span className="font-display text-3xl">{formatPrice(total)}</span>
                </div>
                <button
                  onClick={() => { setPlaced(true); clear(); window.scrollTo({ top: 0 }); }}
                  className="w-full bg-orange text-white rounded-full py-4 font-semibold hover:bg-orange-600 transition"
                >
                  Checkout
                </button>
                <p className="text-xs text-cream/50 mt-4 leading-relaxed">
                  Secure checkout via Wix Payments. Digital products are delivered by email or private download link within
                  24-48 hours after payment.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
