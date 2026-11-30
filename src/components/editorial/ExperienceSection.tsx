'use client';

import React, { useState } from 'react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { EXPERIENCES, HULT_PROGRESSION } from '@/data/portfolio';
import { ScrollReveal, SectionHeader } from './ScrollReveal';

type FilterTab = 'ALL' | 'CURRENT' | 'PAST';

export default function ExperienceSection() {
  const [filter, setFilter] = useState<FilterTab>('ALL');
  const [activeId, setActiveId] = useState<string>(EXPERIENCES[0].id);

  const visibleExperiences = EXPERIENCES.filter((item) => {
    if (filter === 'ALL') return true;
    return item.status === filter;
  });

  return (
    <section id="experience" className="py-24 sm:py-32 px-5 sm:px-8 md:px-12 border-b hairline">
      <div className="max-w-7xl mx-auto space-y-16">
        <ScrollReveal>
          <SectionHeader
            code="/ 03 — EXPERIENCE"
            meta="CURRENT ROLES & PAST TENURES"
            title="EXPERIENCE"
          />
        </ScrollReveal>

        {/* Finance & Business Strategy Visual Anchor */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 border hairline bg-[#0b1120] p-5 sm:p-6 items-center">
            <div className="lg:col-span-5 aspect-[16/10] overflow-hidden border hairline bg-[#05070b] relative">
              <img
                src="/images/finance-analysis.webp"
                alt="Financial and business strategy analytics workspace"
                loading="lazy"
                className="w-full h-full object-cover brightness-90 contrast-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070b]/75 via-transparent to-transparent" />
            </div>
            <div className="lg:col-span-7 space-y-2">
              <span className="type-label text-[#19BFEF] uppercase block">
                FINANCE × BUSINESS × GROWTH
              </span>
              <h3 className="type-card uppercase text-[#f5f7fa]">
                Building across brand strategy, digital growth, and venture operations.
              </h3>
              <p className="type-body text-[#94a3b8]">
                Combining analytical business thinking with hands-on marketing, sales growth, and
                community leadership across active ventures and campus organizations.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b hairline pb-4">
          <div className="flex items-center gap-2">
            {(['ALL', 'CURRENT', 'PAST'] as FilterTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`font-mono text-[11px] tracking-[0.18em] uppercase px-4 py-2 border transition-colors cursor-pointer ${
                  filter === tab
                    ? 'border-[#19BFEF] bg-[#19BFEF]/10 text-[#19BFEF]'
                    : 'hairline text-[#94a3b8] hover:text-[#f5f7fa]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <span className="font-mono text-[11px] tracking-[0.16em] text-[#94a3b8] uppercase">
            {visibleExperiences.length} ROLES INDEXED
          </span>
        </div>

        {/* Interactive Editorial Timeline */}
        <div className="divide-y hairline border-b hairline">
          {visibleExperiences.map((exp) => {
            const isExpanded = activeId === exp.id;
            return (
              <div
                key={exp.id}
                className={`transition-colors duration-300 ${
                  isExpanded ? 'bg-white/[0.02]' : 'hover:bg-white/[0.015]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveId(isExpanded ? '' : exp.id)}
                  data-cursor="EXPLORE"
                  aria-expanded={isExpanded}
                  className="w-full text-left py-6 sm:py-7 px-2 sm:px-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center cursor-pointer"
                >
                  <div className="md:col-span-2 flex items-center gap-3">
                    <span className="font-mono text-xs text-[#19BFEF]">{exp.order}</span>
                    <span
                      className={`font-mono text-[10px] tracking-[0.16em] px-2 py-0.5 border uppercase ${
                        exp.status === 'CURRENT'
                          ? 'border-[#19BFEF]/40 text-[#19BFEF]'
                          : 'border-[#f97316]/40 text-[#f97316]'
                      }`}
                    >
                      {exp.status}
                    </span>
                  </div>

                  <div className="md:col-span-5">
                    <h3 className="type-card uppercase text-[#f5f7fa]">
                      {exp.org}
                    </h3>
                    <p className="text-sm text-[#94a3b8] mt-0.5">{exp.role}</p>
                  </div>

                  <div className="md:col-span-3 font-mono text-xs text-[#94a3b8] uppercase">
                    {exp.period}
                  </div>

                  <div className="md:col-span-2 flex md:justify-end items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#f5f7fa] uppercase">
                    <span>{isExpanded ? 'CLOSE' : 'EXPLORE'}</span>
                    <span className="text-[#19BFEF]">{isExpanded ? '−' : '+'}</span>
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-2 sm:px-4 pb-8 pt-2 grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div className="md:col-start-3 md:col-span-7 space-y-4">
                      <p className="type-body text-[#cbd5e1]">
                        {exp.summary}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {exp.focus.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[11px] tracking-wide px-3 py-1 border hairline text-[#94a3b8]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="md:col-span-3 flex md:justify-end items-end">
                      {exp.domain && (
                        <a
                          href={exp.domain}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="OPEN"
                          className="editorial-link font-mono text-xs tracking-[0.16em] text-[#19BFEF] uppercase"
                        >
                          VISIT PLATFORM <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Dedicated Hult Prize Career Progression */}
        <ScrollReveal className="pt-8">
          <div className="border hairline bg-[#0b1120] p-6 sm:p-10 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b hairline pb-4">
              <span className="font-mono text-[11px] tracking-[0.22em] text-[#19BFEF] uppercase">
                LEADERSHIP PROGRESSION // HULT PRIZE AT BUBT
              </span>
              <span className="font-mono text-[11px] tracking-[0.18em] text-[#94a3b8] uppercase">
                2025–26 → 2026–27
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-11 gap-6 items-stretch">
              {/* Step 1: 2025-26 Volunteer */}
              <div className="lg:col-span-5 border hairline bg-[#05070b] p-6 space-y-4">
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em]">
                  <span className="text-[#f97316]">{HULT_PROGRESSION.past.status}</span>
                  <span className="text-[#94a3b8]">{HULT_PROGRESSION.past.cycle}</span>
                </div>
                <div>
                  <h3 className="type-card uppercase text-[#f5f7fa]">
                    {HULT_PROGRESSION.past.role}
                  </h3>
                  <p className="font-mono text-xs text-[#94a3b8] uppercase mt-1">
                    {HULT_PROGRESSION.past.org}
                  </p>
                </div>
                <p className="type-body text-[#94a3b8]">
                  {HULT_PROGRESSION.past.description}
                </p>
              </div>

              {/* Progression Connector */}
              <div className="lg:col-span-1 flex items-center justify-center py-2">
                <div className="flex lg:flex-col items-center gap-2 text-[#19BFEF]">
                  <span className="font-mono text-[10px] tracking-[0.16em] uppercase">NEXT</span>
                  <ArrowDown size={20} className="lg:rotate-[-90deg]" />
                </div>
              </div>

              {/* Step 2: 2026-27 Associate Director */}
              <div className="lg:col-span-5 border border-[#19BFEF]/40 bg-[#05070b] p-6 space-y-4">
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.14em]">
                  <span className="text-[#19BFEF]">{HULT_PROGRESSION.current.status}</span>
                  <span className="text-[#f5f7fa]">{HULT_PROGRESSION.current.cycle}</span>
                </div>
                <div>
                  <h3 className="type-card uppercase text-[#f5f7fa]">
                    {HULT_PROGRESSION.current.role}
                  </h3>
                  <p className="font-mono text-xs text-[#19BFEF] uppercase mt-1.5">
                    {HULT_PROGRESSION.current.org}
                  </p>
                </div>
                <p className="type-body text-[#cbd5e1]">
                  {HULT_PROGRESSION.current.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {HULT_PROGRESSION.current.focus.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-[10px] tracking-wide px-2.5 py-1 border hairline text-[#94a3b8]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
