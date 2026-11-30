'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { VENTURES } from '@/data/portfolio';
import { ScrollReveal, SectionHeader } from './ScrollReveal';

export default function VenturesSection() {
  return (
    <section id="ventures" className="py-24 sm:py-32 px-5 sm:px-8 md:px-12 border-b hairline bg-[#0b1120]">
      <div className="max-w-7xl mx-auto space-y-16">
        <ScrollReveal>
          <SectionHeader
            code="/ 05 — VENTURES"
            meta="WHAT I AM BUILDING"
            title="VENTURES"
          />
        </ScrollReveal>

        {/* Entrepreneurship & Venture Strategy Visual */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 border hairline bg-[#05070b] p-5 sm:p-6 items-center">
            <div className="lg:col-span-5 aspect-[16/10] overflow-hidden border hairline bg-[#0b1120] relative">
              <img
                src="/images/entrepreneurship.webp"
                alt="Entrepreneurship and startup strategy planning board"
                loading="lazy"
                className="w-full h-full object-cover brightness-90 contrast-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070b]/75 via-transparent to-transparent" />
            </div>
            <div className="lg:col-span-7 space-y-2">
              <span className="type-label text-[#19BFEF] uppercase block">
                ENTREPRENEURSHIP × EXECUTION
              </span>
              <h3 className="type-card uppercase text-[#f5f7fa]">
                Turning ideas into structured creative, educational, and product ventures.
              </h3>
              <p className="type-body text-[#94a3b8]">
                Active leadership across Zyvora Creative, Study Abroad With Scholarship (SAWS), and
                Maglyn.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="space-y-12">
          {VENTURES.map((venture) => (
            <ScrollReveal key={venture.id}>
              <article className="border hairline bg-[#05070b] p-6 sm:p-10 space-y-8">
                {/* Header Row */}
                <div className="flex flex-wrap items-start justify-between gap-6 border-b hairline pb-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase">
                      <span className="text-[#19BFEF]">VENTURE {venture.index}</span>
                      <span className="text-[#94a3b8]">{'//'}</span>
                      <span className="text-[#94a3b8]">{venture.status}</span>
                    </div>
                    <h3 className="type-section uppercase text-[#f5f7fa]">
                      {venture.name}
                      {venture.shortName && (
                        <span className="text-[#19BFEF] ml-3 text-xl sm:text-2xl">
                          ({venture.shortName})
                        </span>
                      )}
                    </h3>
                    {venture.tagline && (
                      <p className="font-mono text-xs sm:text-sm tracking-[0.16em] text-[#19BFEF] uppercase pt-1">
                        “{venture.tagline}”
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col sm:items-end gap-2">
                    <span className="font-mono text-xs text-[#f5f7fa] uppercase">
                      {venture.role}
                    </span>
                    {venture.domain && (
                      <span className="font-mono text-xs text-[#94a3b8]">{venture.domain}</span>
                    )}
                  </div>
                </div>

                {/* Body */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-7 space-y-6">
                    <p className="type-body text-[#cbd5e1]">
                      {venture.positioning}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {venture.focus.map((item) => (
                        <span
                          key={item}
                          className="font-mono text-[11px] tracking-wide px-3 py-1.5 border hairline text-[#94a3b8]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
                    {venture.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="OPEN"
                        className="inline-flex items-center gap-2 border hairline hover:border-[#19BFEF] px-5 py-3 font-mono text-xs tracking-[0.16em] text-[#f5f7fa] hover:text-[#19BFEF] transition-colors uppercase"
                      >
                        {link.label} <ArrowUpRight size={14} />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Maglyn Editorial Photo Strip */}
                {venture.images && venture.images.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t hairline">
                    {venture.images.map((img) => (
                      <figure
                        key={img.src}
                        className="group overflow-hidden border hairline bg-[#0b1120]"
                      >
                        <div className="aspect-[4/5] overflow-hidden bg-[#05070b] p-2 flex items-center justify-center">
                          <img
                            src={img.src}
                            alt={img.alt}
                            loading="lazy"
                            className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-700"
                          />
                        </div>
                        {img.caption && (
                          <figcaption className="px-3 py-2 font-mono text-[10px] tracking-[0.16em] text-[#94a3b8] uppercase border-t hairline">
                            {img.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                )}
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
