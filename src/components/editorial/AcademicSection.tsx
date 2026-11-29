'use client';

import React from 'react';
import { ACADEMIC_PROFILE } from '@/data/portfolio';
import { ScrollReveal } from './ScrollReveal';

export default function AcademicSection() {
  return (
    <section className="py-24 sm:py-28 px-5 sm:px-8 md:px-12 border-b hairline bg-[#0a0c11]">
      <div className="max-w-7xl mx-auto space-y-12">
        <ScrollReveal>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b hairline pb-4">
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#22d3ee] uppercase">
              ACADEMIC FOUNDATION
            </span>
            <span className="font-mono text-[11px] tracking-[0.18em] text-[#8b92a5] uppercase">
              BUBT // DHAKA, BANGLADESH
            </span>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          {/* Editorial Giant Typography */}
          <ScrollReveal variant="clip" className="lg:col-span-6 space-y-4">
            <div className="font-display text-[clamp(3.5rem,9vw,7.5rem)] font-semibold uppercase tracking-[-0.02em] leading-[0.86] text-[#ededf0]">
              <span className="block">{ACADEMIC_PROFILE.degree}</span>
              <span className="block text-[#8b92a5]">/</span>
              <span className="block text-[#22d3ee]">{ACADEMIC_PROFILE.direction}</span>
            </div>
            <p className="font-mono text-xs sm:text-sm tracking-[0.14em] text-[#ededf0] uppercase pt-2">
              {ACADEMIC_PROFILE.institution}
            </p>
          </ScrollReveal>

          {/* Interests & Future Direction */}
          <ScrollReveal delayMs={100} className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#8b92a5] uppercase">
                CORE ACADEMIC INTERESTS
              </p>
              <div className="flex flex-wrap gap-2">
                {ACADEMIC_PROFILE.interests.map((interest) => (
                  <span
                    key={interest}
                    className="font-mono text-xs tracking-wide px-3.5 py-2 border hairline bg-white/[0.02] text-[#ededf0]"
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
                  className="border hairline p-4 bg-[#08090c] space-y-1.5"
                >
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#f97316] uppercase">
                    FUTURE GOAL
                  </span>
                  <h3 className="font-display text-2xl uppercase tracking-tight text-[#ededf0]">
                    {goal.label}
                  </h3>
                  <p className="text-xs text-[#8b92a5]">{goal.note}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
