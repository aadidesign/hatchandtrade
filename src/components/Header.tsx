'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { nav } from '@/lib/content';
import { useCart } from '@/lib/cart';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const { count, setOpen } = useCart();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenu(false), [pathname]);

  return (
    <header className="fixed top-0 inset-x-0 z-[100] pointer-events-none px-3 md:px-6 pt-3 md:pt-4">
      <nav
        className={`mx-auto max-w-[1340px] pointer-events-auto flex items-center justify-between rounded-2xl px-4 md:px-6 transition-all duration-500 ${
          scrolled ? 'glass shadow-lg shadow-ink/5 py-2.5' : 'bg-white/70 backdrop-blur-md py-3.5 border border-white/60'
        }`}
      >
        <Link href="/" className="flex items-center gap-2 group">
          <Image
            src="/assets/logo.png"
            alt="Hatch & Trade"
            width={150}
            height={42}
            priority
            className="h-9 w-auto rounded-md group-hover:scale-[1.03] transition-transform"
          />
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {nav.map((n) => {
            const active = n.href === '/' ? pathname === '/' : pathname.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                  active ? 'text-orange' : 'text-ink/70 hover:text-ink'
                }`}
              >
                {n.label}
                {active && (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute left-1/2 -translate-x-1/2 bottom-1 w-1.5 h-1.5 rounded-full bg-orange"
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <button
            onClick={() => setOpen(true)}
            aria-label="Open cart"
            className="relative grid place-items-center w-10 h-10 rounded-full hover:bg-ink/5 transition"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18M16 10a4 4 0 0 1-8 0" />
            </svg>
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-orange text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] px-1 grid place-items-center">
                {count}
              </span>
            )}
          </button>
          <Link
            href="/shop"
            className="hidden md:inline-flex bg-ink text-cream rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-orange transition-colors"
          >
            Get Started
          </Link>
          <button
            onClick={() => setMenu((m) => !m)}
            className="lg:hidden grid place-items-center w-10 h-10 rounded-full hover:bg-ink/5"
            aria-label="Menu"
          >
            <div className="flex flex-col gap-[5px] items-end">
              <span className={`h-0.5 bg-ink transition-all ${menu ? 'w-5 rotate-45 translate-y-[7px]' : 'w-5'}`} />
              <span className={`h-0.5 bg-ink transition-all ${menu ? 'opacity-0' : 'w-3.5'}`} />
              <span className={`h-0.5 bg-ink transition-all ${menu ? 'w-5 -rotate-45 -translate-y-[7px]' : 'w-5'}`} />
            </div>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden pointer-events-auto mx-auto max-w-[1340px] mt-2 glass rounded-2xl p-4 shadow-xl"
          >
            <div className="flex flex-col">
              {nav.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="px-4 py-3 text-lg font-display rounded-xl hover:bg-ink/5 transition"
                >
                  {n.label}
                </Link>
              ))}
              <Link href="/shop" className="mt-2 bg-ink text-cream rounded-xl px-4 py-3 text-center font-semibold">
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
