'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_IDENTITY } from '@/data/portfolio';

const FOOTER_SOCIALS = SITE_IDENTITY.socials.filter((s) =>
  ['LinkedIn', 'GitHub', 'Facebook', 'Medium'].includes(s.label)
);

export default function FinalFrame() {
  return (
    <footer className="relative py-16 sm:py-20 px-5 sm:px-8 md:px-12 bg-[#05070b] border-t hairline">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-1.5">
            <p className="font-display text-xl sm:text-2xl font-semibold uppercase tracking-tight text-[#f5f7fa]">
              {SITE_IDENTITY.name}
            </p>
            <p className="font-mono text-xs tracking-[0.12em] text-[#94a3b8]">
              {SITE_IDENTITY.descriptor}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {FOOTER_SOCIALS.map((soc) => (
              <a
                key={soc.label}
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                data-cursor="OPEN"
                className="editorial-link font-mono text-xs tracking-[0.16em] text-[#94a3b8] hover:text-[#38bdf8] uppercase transition-colors"
              >
                {soc.label} <ArrowUpRight size={13} />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t hairline pt-6 font-mono text-[11px] tracking-[0.16em] text-[#94a3b8] uppercase">
          <span>{SITE_IDENTITY.location}</span>
          <span>© 2026 {SITE_IDENTITY.name}</span>
        </div>
      </div>
    </footer>
  );
}
