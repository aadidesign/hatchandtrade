'use client';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/lib/cart';
import { formatPrice } from '@/lib/content';

export default function CartDrawer() {
  const { items, open, setOpen, remove, setQty, total, count, clear } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[200] bg-ink/40 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 z-[201] h-full w-full max-w-md bg-cream shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-ink/10">
              <h3 className="font-display text-2xl">Your cart {count > 0 && <span className="text-orange">({count})</span>}</h3>
              <button onClick={() => setOpen(false)} className="w-9 h-9 grid place-items-center rounded-full hover:bg-ink/5" aria-label="Close">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-5 px-8 text-center">
                <div className="w-16 h-16 rounded-2xl bg-sand grid place-items-center text-orange">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18M16 10a4 4 0 0 1-8 0" />
                  </svg>
                </div>
                <p className="text-ink/60">Your cart is empty. Find the fix for what happens after the click.</p>
                <Link href="/shop" onClick={() => setOpen(false)} className="bg-ink text-cream rounded-full px-6 py-3 text-sm font-semibold hover:bg-orange transition">
                  Browse products
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-hide">
                  {items.map((i) => (
                    <div key={i.slug} className="flex gap-4 bg-white rounded-2xl p-3 border border-ink/5">
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-sand shrink-0 relative">
                        <Image src={i.image} alt={i.name} fill className="object-cover" sizes="80px" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium leading-snug line-clamp-2">{i.name}</p>
                        <p className="text-orange font-semibold mt-1">{formatPrice(i.price)}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <div className="flex items-center border border-ink/15 rounded-full">
                            <button onClick={() => setQty(i.slug, i.qty - 1)} className="w-7 h-7 grid place-items-center hover:text-orange">−</button>
                            <span className="w-6 text-center text-sm">{i.qty}</span>
                            <button onClick={() => setQty(i.slug, i.qty + 1)} className="w-7 h-7 grid place-items-center hover:text-orange">+</button>
                          </div>
                          <button onClick={() => remove(i.slug)} className="text-xs text-ink/50 hover:text-orange underline">
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-6 border-t border-ink/10 space-y-4">
                  <div className="flex justify-between items-baseline">
                    <span className="text-ink/60">Subtotal</span>
                    <span className="font-display text-2xl">{formatPrice(total)}</span>
                  </div>
                  <p className="text-xs text-ink/45">All prices include VAT. Secure checkout via Wix Payments.</p>
                  <Link
                    href="/cart"
                    onClick={() => setOpen(false)}
                    className="block text-center bg-ink text-cream rounded-full px-6 py-4 font-semibold hover:bg-orange transition"
                  >
                    Checkout
                  </Link>
                  <button onClick={clear} className="w-full text-center text-xs text-ink/45 hover:text-orange">
                    Clear cart
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
