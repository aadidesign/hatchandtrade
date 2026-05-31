'use client';
import { useRef, ReactNode, MouseEvent } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function MagneticButton({
  children,
  href,
  onClick,
  className = '',
  strength = 0.35,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  const move = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = 'translate(0, 0)';
  };

  const inner = (
    <motion.span
      ref={ref}
      onMouseMove={move}
      onMouseLeave={leave}
      className={`inline-flex items-center justify-center transition-transform duration-300 ease-out ${className}`}
      whileTap={{ scale: 0.96 }}
    >
      {children}
    </motion.span>
  );

  if (href) {
    const external = href.startsWith('http') || href.startsWith('mailto');
    if (external)
      return (
        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
          {inner}
        </a>
      );
    return <Link href={href}>{inner}</Link>;
  }
  return (
    <button onClick={onClick} type="button">
      {inner}
    </button>
  );
}
