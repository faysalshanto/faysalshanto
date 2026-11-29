'use client';

import React from 'react';
import { ScrollReveal, SectionHeader } from './ScrollReveal';

const ACADEMIC_INTERESTS = [
  'Financial Analysis',
  'Corporate Finance',
  'Investment',
  'Business Strategy',
  'Marketing',
  'Entrepreneurship',
];

const PRACTICAL_AREAS = [
  'Marketing',
  'Branding',
  'Digital Communication',
  'Event Management',
  'Community Building',
  'Student Leadership',
  'Entrepreneurship',
  'Creative Projects',
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32 px-5 sm:px-8 md:px-12 border-b hairline">
      <div className="max-w-7xl mx-auto space-y-14">
        <ScrollReveal>
          <SectionHeader
            code="/ 02 — PROFILE"
            meta="IDENTITY // BUBT DHAKA"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left: Large Editorial Statement */}
          <ScrollReveal variant="clip" className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold uppercase tracking-tight leading-[0.94] text-[#ededf0]">
              FINANCE-FOCUSED
              <span className="block text-[#8b92a5]">BUSINESS STUDENT</span>
              <span className="block text-[#22d3ee]">BUILDING IN PUBLIC.</span>
            </h2>

            <div className="pt-4 border-t hairline space-y-2 font-mono text-xs tracking-[0.16em] uppercase">
              <p className="text-[#8b92a5]">LONG-TERM DIRECTION</p>
              <p className="text-[#ededf0]">
                FINANCE + BUSINESS + STRATEGY + ENTREPRENEURSHIP
              </p>
            </div>
          </ScrollReveal>

          {/* Right: Biography & Structured Metadata */}
          <ScrollReveal delayMs={100} className="lg:col-span-6 space-y-8">
            <div className="space-y-4 text-sm sm:text-base text-[#c4c9d4] font-light leading-relaxed">
              <p>
                I am a Finance enthusiast and BBA student at{' '}
                <span className="text-[#ededf0] font-normal">
                  Bangladesh University of Business and Technology (BUBT)
                </span>
                , building a foundation at the intersection of analytical finance, business
                strategy, digital growth, and venture creation.
              </p>
              <p>
                Alongside my academic focus, I actively work across marketing, branding, digital
                communication, event execution, community building, student leadership, and
                early-stage ventures.
              </p>
              <p className="text-[#8b92a5]">
                Looking ahead, my future professional goals include{' '}
                <span className="text-[#ededf0]">CFA preparation</span> and pursuing{' '}
                <span className="text-[#ededf0]">higher studies / an MBA abroad</span> to deepen
                my expertise in corporate finance and investment.
              </p>
            </div>

            {/* Dual Metadata Columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t hairline">
              <div className="space-y-3">
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#22d3ee] uppercase">
                  ACADEMIC INTERESTS
                </p>
                <ul className="space-y-1.5 font-mono text-xs text-[#8b92a5]">
                  {ACADEMIC_INTERESTS.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-[#22d3ee]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#22d3ee] uppercase">
                  ACTIVE WORK AREAS
                </p>
                <ul className="space-y-1.5 font-mono text-xs text-[#8b92a5]">
                  {PRACTICAL_AREAS.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-white/40" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
