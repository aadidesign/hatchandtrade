'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Product, formatPrice } from '@/lib/content';
import { useCart } from '@/lib/cart';

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { add } = useCart();
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col bg-white rounded-[24px] overflow-hidden border border-ink/5 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500"
    >
      <Link href={`/product/${product.slug}`} className="relative aspect-[4/3] overflow-hidden bg-sand block">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
          sizes="(max-width:768px) 100vw, 400px"
        />
        {product.badge && (
          <span className="absolute top-4 left-4 glass rounded-full px-3 py-1 text-xs font-semibold font-mono uppercase tracking-wide">
            {product.badge}
          </span>
        )}
        {product.salePrice != null && (
          <span className="absolute top-4 right-4 bg-orange text-white rounded-full px-3 py-1 text-xs font-bold">
            Sale
          </span>
        )}
      </Link>
      <div className="flex flex-col flex-1 p-6">
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-display text-xl md:text-2xl font-medium leading-snug group-hover:text-orange transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="mt-3 text-ink/60 text-sm leading-relaxed line-clamp-3 flex-1">{product.short}</p>
        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl">{formatPrice(product.salePrice ?? product.price)}</span>
            {product.salePrice != null && (
              <span className="text-ink/40 line-through text-sm">{formatPrice(product.price)}</span>
            )}
          </div>
          <button
            onClick={() =>
              add({ slug: product.slug, name: product.name, price: product.salePrice ?? product.price, image: product.image })
            }
            className="w-11 h-11 rounded-full bg-ink text-cream grid place-items-center hover:bg-orange transition-colors"
            aria-label={`Add ${product.name} to cart`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
