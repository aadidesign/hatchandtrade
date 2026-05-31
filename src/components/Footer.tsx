import Link from 'next/link';
import Image from 'next/image';
import { brand, contact, social, legalPages, nav } from '@/lib/content';

export default function Footer() {
  return (
    <footer className="bg-ink text-cream pt-20 pb-10 mt-10 rounded-t-[36px] relative overflow-hidden">
      <div className="absolute -top-32 -right-24 w-96 h-96 rounded-full bg-orange/20 blur-3xl pointer-events-none" />
      <div className="max-w-[1340px] mx-auto px-6 md:px-8 relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-5">
            <Image src="/assets/logo.png" alt="Hatch & Trade" width={170} height={48} className="h-11 w-auto rounded-md" />
            <p className="mt-6 text-cream/70 max-w-sm leading-relaxed">
              {brand.sub}
            </p>
            <p className="mt-6 font-display text-2xl italic text-orange">{brand.promise}</p>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-mono text-xs uppercase tracking-widest text-cream/50 mb-5">Explore</h4>
            <ul className="space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-cream/80 hover:text-orange transition">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/cart" className="text-cream/80 hover:text-orange transition">
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-mono text-xs uppercase tracking-widest text-cream/50 mb-5">Social</h4>
            <ul className="space-y-3">
              {social.map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="text-cream/80 hover:text-orange transition">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-cream/50 mb-5">Policy</h4>
            <ul className="space-y-3">
              {legalPages.map((p) => (
                <li key={p.slug}>
                  <Link href={`/legal/${p.slug}`} className="text-cream/80 hover:text-orange transition text-sm">
                    {p.title.replace(/\s*\(.*\)/, '')}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-col md:flex-row gap-4 md:items-center justify-between text-sm text-cream/55">
          <div className="flex flex-col gap-1">
            <span>{brand.copyright}</span>
            <span>{brand.vatNote}</span>
          </div>
          <div className="flex flex-col md:items-end gap-1">
            <a href={`mailto:${contact.email}`} className="hover:text-orange transition">
              {contact.email}
            </a>
            <span>
              {contact.street}, {contact.city}, {contact.country}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
