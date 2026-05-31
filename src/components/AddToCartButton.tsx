'use client';
import { useState } from 'react';
import { useCart } from '@/lib/cart';
import { Product, formatPrice } from '@/lib/content';

export default function AddToCartButton({ product }: { product: Product }) {
  const { add, setOpen } = useCart();
  const [added, setAdded] = useState(false);
  const price = product.salePrice ?? product.price;

  const handle = () => {
    add({ slug: product.slug, name: product.name, price, image: product.image });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <button
        onClick={handle}
        className="group flex-1 bg-ink text-cream rounded-full px-7 py-4 font-semibold hover:bg-orange transition-colors flex items-center justify-center gap-3"
      >
        {added ? 'Added to cart ✓' : product.price === 0 ? 'Get it free' : `Buy Now, ${formatPrice(price)}`}
      </button>
      <button
        onClick={() => {
          add({ slug: product.slug, name: product.name, price, image: product.image });
          setOpen(true);
        }}
        className="sm:w-auto border border-ink/20 rounded-full px-7 py-4 font-medium hover:border-orange hover:text-orange transition"
      >
        Add &amp; keep browsing
      </button>
    </div>
  );
}
