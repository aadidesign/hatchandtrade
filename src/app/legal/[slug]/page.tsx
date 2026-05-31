import type { Metadata } from 'next';
import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { legalPages } from '@/lib/content';

export function generateStaticParams() {
  return legalPages.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = legalPages.find((x) => x.slug === params.slug);
  return { title: p ? `${p.title} | Hatch & Trade` : 'Legal | Hatch & Trade' };
}

function readDoc(file: string): string {
  try {
    return fs.readFileSync(path.join(process.cwd(), 'src/content/legal', `${file}.txt`), 'utf8');
  } catch {
    return '';
  }
}

export default function LegalPage({ params }: { params: { slug: string } }) {
  const page = legalPages.find((p) => p.slug === params.slug);
  if (!page) notFound();
  const raw = readDoc(page.file);
  // Skip the first line (the on-page title) to avoid duplication.
  const lines = raw.split('\n').slice(1);

  return (
    <section className="pt-36 md:pt-44 pb-24 bg-cream min-h-screen">
      <div className="max-w-3xl mx-auto px-6 md:px-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-2.5 h-2.5 bg-orange rounded-[3px]" />
          <span className="font-mono text-xs uppercase tracking-widest">Legal</span>
        </div>
        <h1 className="font-display text-4xl md:text-6xl font-light tracking-tight leading-[1.05] mb-10">{page.title}</h1>

        <article className="bg-white rounded-[24px] border border-ink/5 p-7 md:p-12">
          {lines.map((line, i) => {
            const t = line.trim();
            if (!t) return <div key={i} className="h-3" />;
            // Numbered section headers e.g. "1. Scope / Geltungsbereich"
            if (/^\d+\.\s/.test(t)) {
              return (
                <h2 key={i} className="font-display text-2xl md:text-3xl font-medium mt-10 mb-3 first:mt-0">
                  {t}
                </h2>
              );
            }
            if (t === 'English:' || t === 'Deutsch:') {
              return (
                <p key={i} className="font-mono text-xs uppercase tracking-widest text-orange mt-5 mb-1">
                  {t.replace(':', '')}
                </p>
              );
            }
            if (t.startsWith('http')) {
              return (
                <p key={i} className="my-1">
                  <a href={t} target="_blank" rel="noreferrer" className="text-orange underline break-all">
                    {t}
                  </a>
                </p>
              );
            }
            return (
              <p key={i} className="text-ink/75 leading-relaxed my-1.5">
                {t}
              </p>
            );
          })}
        </article>

        <div className="mt-10 flex flex-wrap gap-2">
          {legalPages
            .filter((p) => p.slug !== page.slug)
            .map((p) => (
              <Link
                key={p.slug}
                href={`/legal/${p.slug}`}
                className="bg-white border border-ink/10 rounded-full px-4 py-2 text-sm hover:border-orange hover:text-orange transition"
              >
                {p.title.replace(/\s*\(.*\)/, '')}
              </Link>
            ))}
        </div>
      </div>
    </section>
  );
}
