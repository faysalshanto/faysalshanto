'use client';

import React, { useEffect, useState } from 'react';
import { Award, Maximize2, X } from 'lucide-react';
import { ACHIEVEMENTS, NASA_ACHIEVEMENT } from '@/data/portfolio';
import { ScrollReveal, SectionHeader } from './ScrollReveal';

function CertificateDocument({ large = false }: { large?: boolean }) {
  return (
    <div
      className={`relative border border-white/15 bg-gradient-to-br from-[#0c111d] via-[#090c14] to-[#0d1322] text-[#f5f7fa] ${
        large ? 'p-8 sm:p-14 md:p-16' : 'p-6 sm:p-10'
      }`}
    >
      {/* Corner Registration Marks */}
      <span className="absolute top-3 left-3 h-3 w-3 border-t border-l border-[#38bdf8]/60" />
      <span className="absolute top-3 right-3 h-3 w-3 border-t border-r border-[#38bdf8]/60" />
      <span className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#38bdf8]/60" />
      <span className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[#38bdf8]/60" />

      <div className="space-y-6 sm:space-y-8 text-center max-w-2xl mx-auto">
        <div className="space-y-1.5">
          <p className="font-mono text-[10px] sm:text-xs tracking-[0.26em] text-[#38bdf8] uppercase">
            CERTIFICATE OF PARTICIPATION
          </p>
          <p className="font-mono text-xs sm:text-sm tracking-[0.18em] text-[#94a3b8] uppercase">
            {NASA_ACHIEVEMENT.event} • {NASA_ACHIEVEMENT.date}
          </p>
        </div>

        <div className="space-y-2 border-y hairline py-6 sm:py-8">
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#94a3b8] uppercase">
            PRESENTED TO
          </p>
          <h4
            className={`font-display uppercase tracking-tight text-white ${
              large ? 'text-4xl sm:text-6xl' : 'text-3xl sm:text-4xl'
            }`}
          >
            {NASA_ACHIEVEMENT.recipient}
          </h4>
          <p className="font-mono text-xs tracking-[0.22em] text-[#38bdf8] uppercase pt-2">
            {NASA_ACHIEVEMENT.title}
          </p>
        </div>

        <p
          className={`text-[#c4c9d4] font-light leading-relaxed ${
            large ? 'text-base sm:text-lg' : 'text-xs sm:text-sm'
          }`}
        >
          {NASA_ACHIEVEMENT.citation}
        </p>

        <div className="pt-4 flex flex-col items-center space-y-1">
          <span className="font-mono text-xs sm:text-sm text-[#f5f7fa] tracking-wide">
            {NASA_ACHIEVEMENT.signerName}
          </span>
          <span className="font-mono text-[10px] tracking-[0.16em] text-[#94a3b8] uppercase">
            {NASA_ACHIEVEMENT.signerTitle}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function AchievementsSection() {
  const [certOpen, setCertOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCertOpen(false);
    };
    if (certOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certOpen]);

  return (
    <section id="achievements" className="py-24 sm:py-32 px-5 sm:px-8 md:px-12 border-b hairline">
      <div className="max-w-7xl mx-auto space-y-20">
        <ScrollReveal>
          <SectionHeader
            code="/ 07 — ACHIEVEMENTS"
            meta="VERIFIED RECOGNITIONS"
            title="ACHIEVEMENTS"
          />
        </ScrollReveal>

        {/* NASA Space Apps Challenge 2026 Feature */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center border hairline bg-[#0b1120] p-6 sm:p-10">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2 font-mono text-[11px] tracking-[0.2em] uppercase">
                <span className="text-[#38bdf8] block">
                  NASA SPACE APPS CHALLENGE 2026
                </span>
                <span className="text-[#94a3b8] block">NOVEMBER 14–15, 2026</span>
              </div>

              <h3 className="font-display text-5xl sm:text-6xl md:text-7xl uppercase tracking-[-0.02em] leading-[0.88] text-[#f5f7fa]">
                GALACTIC
                <span className="block text-[#38bdf8]">TEAM MEMBER</span>
              </h3>

              <p className="text-sm sm:text-base text-[#94a3b8] font-light leading-relaxed">
                {NASA_ACHIEVEMENT.citation}
              </p>

              <button
                type="button"
                onClick={() => setCertOpen(true)}
                data-cursor="VIEW"
                className="inline-flex items-center gap-2.5 bg-[#38bdf8] text-[#05070b] font-mono text-xs font-semibold tracking-[0.18em] uppercase px-5 py-3.5 hover:bg-[#38bdf8] transition-colors cursor-pointer"
              >
                <Maximize2 size={14} />
                VIEW CERTIFICATE
              </button>
            </div>

            <div
              onClick={() => setCertOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setCertOpen(true);
              }}
              data-cursor="VIEW"
              aria-label="Open full-screen NASA Space Apps Challenge 2026 certificate"
              className="lg:col-span-7 cursor-pointer group transition-transform duration-500 hover:scale-[1.01]"
            >
              <CertificateDocument />
            </div>
          </div>
        </ScrollReveal>

        {/* Minimal Achievement Wall */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ACHIEVEMENTS.map((ach) => (
            <div
              key={ach.id}
              className="border hairline bg-[#0b1120] p-6 space-y-4 hover:border-[#38bdf8]/40 transition-colors"
            >
              <div className="flex items-center justify-between">
                <Award size={18} className="text-[#38bdf8]" />
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#94a3b8]">
                  {ach.period}
                </span>
              </div>
              <div className="space-y-1">
                <h4 className="font-display text-2xl uppercase tracking-tight text-[#f5f7fa]">
                  {ach.title}
                </h4>
                <p className="font-mono text-[11px] text-[#38bdf8] uppercase">{ach.org}</p>
              </div>
              <p className="text-xs text-[#94a3b8] font-light leading-relaxed">{ach.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Screen Certificate Lightbox Viewer */}
      {certOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="2026 NASA Space Apps Challenge Certificate"
          onClick={() => setCertOpen(false)}
          className="fixed inset-0 z-[90] bg-[#05070b]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl space-y-4"
          >
            <div className="flex items-center justify-between font-mono text-xs tracking-[0.18em] text-[#94a3b8] uppercase">
              <span>2026 NASA SPACE APPS CHALLENGE // OFFICIAL RECORD</span>
              <button
                type="button"
                onClick={() => setCertOpen(false)}
                aria-label="Close certificate viewer"
                className="inline-flex items-center gap-2 border hairline px-3.5 py-1.5 text-[#f5f7fa] hover:border-[#38bdf8] transition-colors cursor-pointer"
              >
                CLOSE <X size={14} />
              </button>
            </div>
            <CertificateDocument large />
          </div>
        </div>
      )}
    </section>
  );
}
