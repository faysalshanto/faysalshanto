'use client';

import React from 'react';
import { ArrowUp } from 'lucide-react';
import { SITE_IDENTITY } from '@/data/portfolio';

export default function FinalFrame() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-24 sm:py-32 px-5 sm:px-8 md:px-12 bg-[#06070a]">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex items-center justify-between border-b hairline pb-4 font-mono text-[11px] tracking-[0.2em] text-[#8b92a5] uppercase">
          <span>FINAL FRAME</span>
          <button
            type="button"
            onClick={scrollToTop}
            data-cursor="OPEN"
            aria-label="Back to top"
            className="inline-flex items-center gap-2 text-[#ededf0] hover:text-[#22d3ee] transition-colors cursor-pointer"
          >
            BACK TO TOP <ArrowUp size={13} />
          </button>
        </div>

        <div className="space-y-4">
          <p className="font-display text-[clamp(3.2rem,10vw,8.5rem)] font-semibold uppercase tracking-[-0.02em] leading-[0.86] text-[#ededf0]">
            FAYSAL
            <span className="block">IBNE SAFIR</span>
            <span className="block text-[#22d3ee]">SHANTO.</span>
          </p>
          <p className="font-mono text-xs sm:text-sm tracking-[0.22em] text-[#8b92a5] uppercase pt-2">
            {SITE_IDENTITY.descriptor}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t hairline pt-6 font-mono text-[11px] tracking-[0.18em] text-[#8b92a5] uppercase">
          <span>{SITE_IDENTITY.location}</span>
          <span>© 2026 {SITE_IDENTITY.name}</span>
        </div>
      </div>
    </footer>
  );
}
