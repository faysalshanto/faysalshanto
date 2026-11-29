'use client';

import React from 'react';
import { ACADEMIC_PROFILE } from '@/data/portfolio';
import { ScrollReveal } from './ScrollReveal';

export default function AcademicSection() {
  return (
    <section className="py-24 sm:py-28 px-5 sm:px-8 md:px-12 border-b hairline bg-[#0b1120]">
      <div className="max-w-7xl mx-auto space-y-12">
        <ScrollReveal>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b hairline pb-4">
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#38bdf8] uppercase">
              ACADEMIC FOUNDATION
            </span>
            <span className="font-mono text-[11px] tracking-[0.18em] text-[#94a3b8] uppercase">
              BUBT // DHAKA, BANGLADESH
            </span>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          {/* Editorial Giant Typography + Academic Visual */}
          <ScrollReveal variant="clip" className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div className="type-statement uppercase text-[#f5f7fa]">
                <span className="block">{ACADEMIC_PROFILE.degree}</span>
                <span className="block text-[#94a3b8]">/</span>
                <span className="block text-[#38bdf8]">{ACADEMIC_PROFILE.direction}</span>
              </div>
              <p className="font-mono text-xs sm:text-sm tracking-[0.12em] text-[#f5f7fa] uppercase">
                {ACADEMIC_PROFILE.institution}
              </p>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden border hairline bg-[#05070b]">
              <img
                src="/images/academic-foundation.webp"
                alt="University library shelves representing BBA Finance academic foundation at BUBT"
                loading="lazy"
                className="w-full h-full object-cover brightness-90 contrast-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070b]/80 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-4 font-mono text-[10px] tracking-[0.14em] text-[#f5f7fa]/85 uppercase">
                BUBT // HIGHER EDUCATION
              </span>
            </div>
          </ScrollReveal>

          {/* Interests & Future Direction */}
          <ScrollReveal delayMs={100} className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <p className="type-label text-[#94a3b8] uppercase">
                CORE ACADEMIC INTERESTS
              </p>
              <div className="flex flex-wrap gap-2">
                {ACADEMIC_PROFILE.interests.map((interest) => (
                  <span
                    key={interest}
                    className="font-mono text-xs tracking-wide px-3.5 py-2 border hairline bg-white/[0.02] text-[#f5f7fa]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t hairline">
              {ACADEMIC_PROFILE.futureGoals.map((goal) => (
                <div
                  key={goal.label}
                  className="border hairline p-4 bg-[#05070b] space-y-1.5"
                >
                  <span className="type-label text-[#f97316] uppercase">
                    FUTURE GOAL
                  </span>
                  <h3 className="type-card uppercase text-[#f5f7fa]">
                    {goal.label}
                  </h3>
                  <p className="text-sm text-[#94a3b8] leading-relaxed">{goal.note}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
