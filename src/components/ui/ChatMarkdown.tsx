'use client';
import { Fragment, ReactNode } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { products } from '@/lib/content';

const PATH_LABELS: Record<string, string> = {
  '/shop': 'Browse the shop',
  '/contact': 'Contact us',
  '/about': 'About Hatch & Trade',
};

function labelForPath(path: string): string {
  const clean = path.replace(/[.,)]+$/, '');
  if (clean.startsWith('/product/')) {
    const slug = clean.split('/product/')[1];
    const p = products.find((x) => x.slug === slug);
    return p ? p.name : 'View product';
  }
  return PATH_LABELS[clean] || clean;
}

function InternalChip({ href, onNavigate }: { href: string; onNavigate?: () => void }) {
  const clean = href.replace(/[.,)]+$/, '');
  return (
    <Link
      href={clean}
      onClick={onNavigate}
      className="inline-flex items-center gap-1 align-middle bg-orange/10 text-orange-600 rounded-full px-2.5 py-0.5 text-[13px] font-medium hover:bg-orange hover:text-white transition-colors my-0.5"
    >
      {labelForPath(clean)}
      <ArrowUpRight size={13} strokeWidth={2.4} />
    </Link>
  );
}

// Inline tokenizer: **bold**, `code`, [text](url), bare urls, internal paths.
const INLINE =
  /(\*\*([^*]+)\*\*)|(`([^`]+)`)|(\[([^\]]+)\]\(([^)]+)\))|(https?:\/\/[^\s)]+)|(\/(?:product\/[a-z0-9-]+|shop|contact|about))/g;

function renderInline(text: string, keyBase: string, onNavigate?: () => void): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  let m: RegExpExecArray | null;
  INLINE.lastIndex = 0;
  while ((m = INLINE.exec(text))) {
    if (m.index > last) out.push(<Fragment key={`${keyBase}-t${i++}`}>{text.slice(last, m.index)}</Fragment>);
    if (m[1]) {
      out.push(<strong key={`${keyBase}-b${i++}`} className="font-semibold text-ink">{m[2]}</strong>);
    } else if (m[3]) {
      out.push(
        <code key={`${keyBase}-c${i++}`} className="font-mono text-[12px] bg-ink/5 rounded px-1 py-0.5">
          {m[4]}
        </code>
      );
    } else if (m[5]) {
      const label = m[6];
      const url = m[7];
      if (url.startsWith('/')) out.push(<InternalChip key={`${keyBase}-l${i++}`} href={url} onNavigate={onNavigate} />);
      else
        out.push(
          <a key={`${keyBase}-l${i++}`} href={url} target="_blank" rel="noreferrer" className="text-orange-600 underline underline-offset-2">
            {label}
          </a>
        );
    } else if (m[8]) {
      out.push(
        <a key={`${keyBase}-u${i++}`} href={m[8]} target="_blank" rel="noreferrer" className="text-orange-600 underline underline-offset-2 break-all">
          {m[8]}
        </a>
      );
    } else if (m[9]) {
      out.push(<InternalChip key={`${keyBase}-p${i++}`} href={m[9]} onNavigate={onNavigate} />);
    }
    last = INLINE.lastIndex;
  }
  if (last < text.length) out.push(<Fragment key={`${keyBase}-end`}>{text.slice(last)}</Fragment>);
  return out;
}

export default function ChatMarkdown({ text, onNavigate }: { text: string; onNavigate?: () => void }) {
  const lines = text.replace(/\r/g, '').split('\n');
  const blocks: ReactNode[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  let para: string[] = [];
  let key = 0;

  const flushPara = () => {
    if (!para.length) return;
    const joined = para.join('\n');
    blocks.push(
      <p key={`p${key++}`} className="leading-relaxed">
        {renderInline(joined, `p${key}`, onNavigate).map((node, idx, arr) => (
          <Fragment key={idx}>
            {node}
            {idx < arr.length - 1 ? null : null}
          </Fragment>
        ))}
      </p>
    );
    para = [];
  };
  const flushList = () => {
    if (!list) return;
    const L = list;
    const Tag = L.ordered ? 'ol' : 'ul';
    blocks.push(
      <Tag key={`l${key++}`} className={`${L.ordered ? 'list-decimal' : 'list-disc'} pl-5 space-y-1 marker:text-orange`}>
        {L.items.map((it, idx) => (
          <li key={idx} className="leading-relaxed pl-0.5">
            {renderInline(it, `li${key}-${idx}`, onNavigate)}
          </li>
        ))}
      </Tag>
    );
    list = null;
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    const t = line.trim();
    const bullet = t.match(/^[-*•]\s+(.*)$/);
    const numbered = t.match(/^\d+[.)]\s+(.*)$/);
    if (bullet) {
      flushPara();
      if (!list || list.ordered) {
        flushList();
        list = { ordered: false, items: [] };
      }
      list.items.push(bullet[1]);
    } else if (numbered) {
      flushPara();
      if (!list || !list.ordered) {
        flushList();
        list = { ordered: true, items: [] };
      }
      list.items.push(numbered[1]);
    } else if (t === '') {
      flushList();
      flushPara();
    } else {
      flushList();
      para.push(t);
    }
  }
  flushList();
  flushPara();

  return <div className="space-y-2.5 text-[14px] text-ink/85">{blocks}</div>;
}
