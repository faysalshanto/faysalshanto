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

        <div className="space-y-12">
          {VENTURES.map((venture) => (
            <ScrollReveal key={venture.id}>
              <article className="border hairline bg-[#05070b] p-6 sm:p-10 space-y-8">
                {/* Header Row */}
                <div className="flex flex-wrap items-start justify-between gap-6 border-b hairline pb-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase">
                      <span className="text-[#38bdf8]">VENTURE {venture.index}</span>
                      <span className="text-[#94a3b8]">{'//'}</span>
                      <span className="text-[#94a3b8]">{venture.status}</span>
                    </div>
                    <h3 className="font-display text-4xl sm:text-6xl uppercase tracking-tight leading-[0.9] text-[#f5f7fa]">
                      {venture.name}
                      {venture.shortName && (
                        <span className="text-[#38bdf8] ml-3 text-3xl sm:text-4xl">
                          ({venture.shortName})
                        </span>
                      )}
                    </h3>
                    {venture.tagline && (
                      <p className="font-mono text-xs sm:text-sm tracking-[0.16em] text-[#38bdf8] uppercase pt-1">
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
                    <p className="text-base sm:text-lg text-[#c4c9d4] font-light leading-relaxed">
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
                        className="inline-flex items-center gap-2 border hairline hover:border-[#38bdf8] px-5 py-3 font-mono text-xs tracking-[0.16em] text-[#f5f7fa] hover:text-[#38bdf8] transition-colors uppercase"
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
                        data-cursor="VIEW"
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
