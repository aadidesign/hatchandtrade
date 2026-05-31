'use client';
import { useState } from 'react';
import { contact, social } from '@/lib/content';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <section className="pt-36 md:pt-44 pb-24 bg-cream min-h-screen">
      <div className="max-w-[1340px] mx-auto px-6 md:px-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-2.5 h-2.5 bg-orange rounded-[3px]" />
          <span className="font-mono text-xs uppercase tracking-widest">Contact</span>
        </div>
        <h1 className="font-display text-5xl md:text-7xl font-light tracking-tight leading-[1.02]">
          Let’s grow your <span className="italic text-orange">shop</span>
        </h1>
        <p className="mt-6 text-ink/70 text-lg max-w-2xl">
          Questions about EtsyBoostPro, a product, or your shop? Send a message and Jared will get back to you, usually
          within a day.
        </p>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Form */}
          <div className="lg:col-span-7">
            {sent ? (
              <div className="bg-white rounded-[24px] border border-ink/5 p-10 md:p-14 text-center">
                <div className="w-14 h-14 rounded-2xl bg-orange/15 text-orange grid place-items-center mx-auto mb-5 text-2xl">✓</div>
                <h2 className="font-display text-3xl font-light">Message ready to send</h2>
                <p className="mt-3 text-ink/65 leading-relaxed max-w-md mx-auto">
                  This demo form is wired to open your email client. For anything urgent, reach us directly at{' '}
                  <a href={`mailto:${contact.email}`} className="text-orange underline">{contact.email}</a>.
                </p>
                <button onClick={() => setSent(false)} className="mt-7 border border-ink/20 rounded-full px-6 py-3 font-medium hover:border-orange hover:text-orange transition">
                  Write another
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const f = e.currentTarget as HTMLFormElement;
                  const name = (f.elements.namedItem('name') as HTMLInputElement).value;
                  const email = (f.elements.namedItem('email') as HTMLInputElement).value;
                  const msg = (f.elements.namedItem('message') as HTMLTextAreaElement).value;
                  const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
                  window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('Hatch & Trade enquiry')}&body=${body}`;
                  setSent(true);
                }}
                className="bg-white rounded-[24px] border border-ink/5 p-7 md:p-10 space-y-5"
              >
                <div className="grid md:grid-cols-2 gap-5">
                  <label className="block">
                    <span className="font-mono text-xs uppercase tracking-widest text-ink/55">Name</span>
                    <input name="name" required className="mt-2 w-full bg-cream rounded-xl px-4 py-3 outline-none focus:ring-2 ring-orange/40" placeholder="Your name" />
                  </label>
                  <label className="block">
                    <span className="font-mono text-xs uppercase tracking-widest text-ink/55">Email</span>
                    <input name="email" type="email" required className="mt-2 w-full bg-cream rounded-xl px-4 py-3 outline-none focus:ring-2 ring-orange/40" placeholder="you@email.com" />
                  </label>
                </div>
                <label className="block">
                  <span className="font-mono text-xs uppercase tracking-widest text-ink/55">Etsy shop link (optional)</span>
                  <input name="shop" className="mt-2 w-full bg-cream rounded-xl px-4 py-3 outline-none focus:ring-2 ring-orange/40" placeholder="https://www.etsy.com/shop/…" />
                </label>
                <label className="block">
                  <span className="font-mono text-xs uppercase tracking-widest text-ink/55">Message</span>
                  <textarea name="message" required rows={5} className="mt-2 w-full bg-cream rounded-xl px-4 py-3 outline-none focus:ring-2 ring-orange/40 resize-none" placeholder="Tell us what’s going on with your shop…" />
                </label>
                <button type="submit" className="bg-ink text-cream rounded-full px-8 py-4 font-semibold hover:bg-orange transition">
                  Send message
                </button>
              </form>
            )}
          </div>

          {/* Details */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-ink text-cream rounded-[24px] p-8">
              <h3 className="font-mono text-xs uppercase tracking-widest text-cream/50 mb-5">Reach us</h3>
              <ul className="space-y-4">
                <li>
                  <p className="text-cream/50 text-xs uppercase tracking-wide">Email</p>
                  <a href={`mailto:${contact.email}`} className="text-lg hover:text-orange transition break-all">{contact.email}</a>
                </li>
                <li>
                  <p className="text-cream/50 text-xs uppercase tracking-wide">Phone</p>
                  <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="text-lg hover:text-orange transition">{contact.phone}</a>
                </li>
                <li>
                  <p className="text-cream/50 text-xs uppercase tracking-wide">Studio</p>
                  <p className="text-lg leading-snug">{contact.street}<br />{contact.city}<br />{contact.country}</p>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-[24px] p-8 border border-ink/5">
              <h3 className="font-mono text-xs uppercase tracking-widest text-ink/55 mb-4">Follow along</h3>
              <div className="flex gap-3">
                {social.map((s) => (
                  <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className="bg-sand rounded-full px-5 py-2.5 text-sm font-medium hover:bg-orange hover:text-white transition">
                    {s.name}
                  </a>
                ))}
              </div>
              <p className="mt-6 text-ink/50 text-sm leading-relaxed">
                {contact.legalName} · {contact.owner}<br />VAT ID {contact.vat}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
