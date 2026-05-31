import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="min-h-screen grid place-items-center bg-cream px-6">
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-orange mb-6">404</p>
        <h1 className="font-display text-6xl md:text-8xl font-light tracking-tight">Page not found</h1>
        <p className="mt-6 text-ink/65 text-lg max-w-md mx-auto">
          This listing got buried. Let’s get you back to something that converts.
        </p>
        <Link href="/" className="mt-9 inline-block bg-ink text-cream rounded-full px-7 py-3.5 font-semibold hover:bg-orange transition">
          Back home
        </Link>
      </div>
    </section>
  );
}
