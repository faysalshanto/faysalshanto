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
            meta="WHO IS FAYSAL IBNE SAFIR SHANTO"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
          {/* Left: Existing Professional Portrait */}
          <ScrollReveal variant="clip" className="lg:col-span-4 space-y-4">
            <div className="relative w-full max-w-[340px] aspect-[4/5] overflow-hidden border hairline bg-[#0b1120]">
              <img
                src="/profile.jpg"
                alt="Faysal Ibne Safir Shanto — Finance Enthusiast, Digital Marketer, Entrepreneur and Student Leader"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070b]/85 via-transparent to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[#f5f7fa]/90 uppercase">
                <span>FAYSAL IBNE SAFIR SHANTO</span>
                <span className="text-[#38bdf8]">DHAKA, BD</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Editorial Statement, Biography & Structured Metadata */}
          <ScrollReveal delayMs={100} className="lg:col-span-8 space-y-8">
            <h2 className="type-statement uppercase text-[#f5f7fa]">
              FINANCE-FOCUSED
              <span className="block text-[#94a3b8]">BUSINESS STUDENT</span>
              <span className="block text-[#38bdf8]">BUILDING IN PUBLIC.</span>
            </h2>

            <div className="space-y-4 type-body text-[#cbd5e1] max-w-2xl">
              <p>
                Faysal Ibne Safir Shanto is a Finance enthusiast and BBA student at{' '}
                <span className="text-[#f5f7fa]">
                  Bangladesh University of Business and Technology (BUBT)
                </span>
                , building a foundation at the intersection of analytical finance, business
                strategy, digital growth, and venture creation.
              </p>
              <p>
                Alongside his academic focus, he actively works across marketing, branding, digital
                communication, event execution, community building, student leadership, and
                early-stage ventures.
              </p>
              <p className="text-[#94a3b8]">
                Looking ahead, his future professional goals include{' '}
                <span className="text-[#f5f7fa]">CFA preparation</span> and pursuing{' '}
                <span className="text-[#f5f7fa]">higher studies / an MBA abroad</span> to deepen
                his expertise in corporate finance and investment.
              </p>
            </div>

            <div className="pt-4 border-t hairline space-y-1.5 type-label uppercase">
              <p className="text-[#94a3b8]">LONG-TERM DIRECTION</p>
              <p className="text-[#f5f7fa]">
                FINANCE + BUSINESS + STRATEGY + ENTREPRENEURSHIP
              </p>
            </div>

            {/* Dual Metadata Columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t hairline">
              <div className="space-y-3">
                <p className="type-label text-[#38bdf8] uppercase">
                  ACADEMIC INTERESTS
                </p>
                <ul className="space-y-1.5 font-mono text-xs text-[#94a3b8]">
                  {ACADEMIC_INTERESTS.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-[#38bdf8]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <p className="type-label text-[#38bdf8] uppercase">
                  ACTIVE WORK AREAS
                </p>
                <ul className="space-y-1.5 font-mono text-xs text-[#94a3b8]">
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
