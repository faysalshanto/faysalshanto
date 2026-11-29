'use client';

import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: 'clip' | 'fade';
  delayMs?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  variant = 'fade',
  delayMs = 0,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const baseClass = variant === 'clip' ? 'reveal-clip' : 'reveal-fade';

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`${baseClass} ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

interface SectionHeaderProps {
  code: string;
  meta?: string;
  title?: string;
}

export function SectionHeader({ code, meta, title }: SectionHeaderProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b hairline pb-4">
        <span className="font-mono text-[11px] tracking-[0.22em] text-[#38bdf8] uppercase">
          {code}
        </span>
        {meta && (
          <span className="font-mono text-[11px] tracking-[0.18em] text-[#94a3b8] uppercase">
            {meta}
          </span>
        )}
      </div>
      {title && (
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight uppercase text-[#f5f7fa] leading-[0.98]">
          {title}
        </h2>
      )}
    </div>
  );
}
