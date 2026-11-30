'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { LEADERSHIP_ROLES, VOLUNTEERING_ITEMS } from '@/data/portfolio';
import { ScrollReveal, SectionHeader } from './ScrollReveal';

export default function LeadershipSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(LEADERSHIP_ROLES[0].id);

  return (
    <section id="leadership" className="py-24 sm:py-32 px-5 sm:px-8 md:px-12 border-b hairline">
      <div className="max-w-7xl mx-auto space-y-20">
        <ScrollReveal>
          <SectionHeader
            code="/ 04 — LEADERSHIP"
            meta="STUDENT LEADERSHIP × COMMUNITIES"
            title="BUILT THROUGH COMMUNITIES."
          />
        </ScrollReveal>

        {/* Leadership & Event Execution Visual Anchor */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 border hairline bg-[#0b1120] p-5 sm:p-6 items-center">
            <div className="lg:col-span-7 space-y-2">
              <span className="type-label text-[#19BFEF] uppercase block">
                CAMPUS &amp; COMMUNITY EXECUTION
              </span>
              <h3 className="type-card uppercase text-[#f5f7fa]">
                Leading student organizations, flagship events, and cross-functional teams.
              </h3>
              <p className="type-body text-[#94a3b8]">
                From BUBT Business Club and EF Hult Prize at BUBT to Leo Club of Dhaka Century Plus
                and BNCC cadet training.
              </p>
            </div>
            <div className="lg:col-span-5 aspect-[16/10] overflow-hidden border hairline bg-[#05070b] relative">
              <img
                src="/images/leadership.webp"
                alt="University seminar and student leadership event stage"
                loading="lazy"
                className="w-full h-full object-cover brightness-90 contrast-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070b]/75 via-transparent to-transparent" />
            </div>
          </div>
        </ScrollReveal>

        {/* Interactive Leadership Directory */}
        <div className="divide-y hairline border-y hairline">
          {LEADERSHIP_ROLES.map((item, idx) => {
            const isActive = hoveredId === item.id;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredId(item.id)}
                className={`py-6 sm:py-8 px-2 sm:px-4 transition-colors duration-300 ${
                  isActive ? 'bg-white/[0.02]' : ''
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline">
                  <div className="lg:col-span-1 font-mono text-xs text-[#94a3b8]">
                    {String(idx + 1).padStart(2, '0')}
                  </div>

                  <div className="lg:col-span-4 space-y-1">
                    <h3 className="type-card uppercase text-[#f5f7fa]">
                      {item.org}
                    </h3>
                    <p className="font-mono text-xs text-[#19BFEF] uppercase">{item.role}</p>
                  </div>

                  <div className="lg:col-span-5 space-y-3">
                    <p className="type-body text-[#cbd5e1]">
                      {item.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.focus.map((f) => (
                        <span
                          key={f}
                          className="font-mono text-[10px] tracking-wide px-2.5 py-0.5 border hairline text-[#94a3b8]"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-2 flex lg:flex-col lg:items-end justify-between gap-2">
                    <span className="font-mono text-xs text-[#94a3b8]">{item.period}</span>
                    {item.caseStudyHref && (
                      <Link
                        href={item.caseStudyHref}
                        data-cursor="VIEW"
                        className="editorial-link font-mono text-[11px] tracking-[0.16em] text-[#19BFEF] uppercase"
                      >
                        CASE STUDY <ArrowUpRight size={13} />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* BUBT Business Club Case Study Feature */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border hairline bg-[#0b1120] p-6 sm:p-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em] text-[#19BFEF] uppercase">
                <span>FEATURED CASE STUDY // BUBTBC</span>
                <span>27 PRODUCTION ASSETS</span>
              </div>
              <h3 className="type-section uppercase text-[#f5f7fa]">
                BUBT BUSINESS CLUB — VOICE OF BUSINESS
              </h3>
              <p className="type-body text-[#94a3b8]">
                Serving as Media & Publication Secretary, directing visual strategy, brand
                identity, stage backdrops, digital promotion, event campaigns, and print
                collaterals for Voice of Business.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Visual Strategy', 'Brand Identity', 'Stage Backdrops', 'Print Collaterals', 'Digital Promotion'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] tracking-wide px-3 py-1 border hairline text-[#f5f7fa]"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
              <div className="pt-2">
                <Link
                  href="/voice-of-business"
                  data-cursor="EXPLORE"
                  className="inline-flex items-center gap-2.5 bg-[#19BFEF] text-[#05070b] font-mono text-xs font-semibold tracking-[0.16em] uppercase px-5 py-3 hover:bg-[#19BFEF] transition-colors"
                >
                  EXPLORE 27 ASSETS <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-3">
              <Link
                href="/voice-of-business"
                data-cursor="VIEW"
                className="col-span-2 aspect-[16/9] overflow-hidden border hairline bg-[#05070b] p-2 flex items-center justify-center group"
              >
                <img
                  src="/voice-of-business/Grand Finale.png"
                  alt="Voice of Business Grand Finale Stage Visual"
                  className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-700"
                />
              </Link>
              <Link
                href="/voice-of-business"
                data-cursor="VIEW"
                className="aspect-[16/10] overflow-hidden border hairline bg-[#05070b] p-2 flex items-center justify-center group"
              >
                <img
                  src="/voice-of-business/VOB - LOGO.png"
                  alt="Voice of Business Official Logo"
                  className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-700"
                />
              </Link>
              <Link
                href="/voice-of-business"
                data-cursor="VIEW"
                className="aspect-[16/10] overflow-hidden border hairline bg-[#05070b] p-2 flex items-center justify-center group"
              >
                <img
                  src="/voice-of-business/VOB - Panel Discussion Banner.png"
                  alt="Voice of Business Panel Discussion Banner"
                  className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-700"
                />
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Compact Volunteering Section */}
        <ScrollReveal>
          <div id="volunteering" className="space-y-6 pt-4 scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b hairline pb-3">
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#94a3b8] uppercase">
                VOLUNTEERING & COMMUNITY SERVICE
              </span>
              <span className="font-mono text-[11px] tracking-[0.16em] text-[#94a3b8] uppercase">
                EXPERIENCE ARCHIVE
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {VOLUNTEERING_ITEMS.map((vol) => (
                <Link
                  key={vol.id}
                  href={`/volunteering/${vol.slug}`}
                  className="group flex flex-col justify-between border hairline bg-[#0b1120] p-5 space-y-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#19BFEF]/40 hover:bg-[#0e1629] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#19BFEF]"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] text-[#94a3b8]">
                      <span className="text-[#19BFEF]">{vol.role.toUpperCase()}</span>
                      <span className="shrink-0">{vol.period}</span>
                    </div>
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-display text-xl uppercase tracking-tight text-[#f5f7fa] group-hover:text-white transition-colors">
                        {vol.org}
                      </h4>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="w-4 h-4 mt-1 shrink-0 text-[#94a3b8]/50 transition-all duration-300 group-hover:text-[#19BFEF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-[#94a3b8] font-light leading-relaxed">
                    {vol.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
