'use client';

import React, { useState } from 'react';
import { SKILL_MATRIX } from '@/data/portfolio';
import { ScrollReveal } from './ScrollReveal';

export default function SkillsSection() {
  const [activeCat, setActiveCat] = useState<string>(SKILL_MATRIX[0].id);

  return (
    <section className="py-24 sm:py-28 px-5 sm:px-8 md:px-12 border-b hairline bg-[#0b1120]">
      <div className="max-w-7xl mx-auto space-y-12">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-6 border-b hairline pb-6">
            <div className="space-y-2">
              <span className="font-mono text-[11px] tracking-[0.22em] text-[#38bdf8] uppercase block">
                CAPABILITY MATRIX
              </span>
              <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-tight text-[#f5f7fa]">
                DISCIPLINES & CAPABILITIES
              </h2>
            </div>
            <span className="font-mono text-[11px] tracking-[0.18em] text-[#94a3b8] uppercase">
              5 CORE DOMAINS
            </span>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Domain Selector */}
          <div className="lg:col-span-5 divide-y hairline border-y hairline">
            {SKILL_MATRIX.map((cat) => {
              const isSelected = activeCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCat(cat.id)}
                  onMouseEnter={() => setActiveCat(cat.id)}
                  data-cursor="EXPLORE"
                  className={`w-full text-left py-4 px-3 flex items-center justify-between transition-colors cursor-pointer ${
                    isSelected ? 'bg-white/[0.03]' : 'hover:bg-white/[0.015]'
                  }`}
                >
                  <div className="space-y-0.5">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#94a3b8] block">
                      {cat.code}
                    </span>
                    <span
                      className={`font-display text-2xl sm:text-3xl uppercase tracking-tight transition-colors ${
                        isSelected ? 'text-[#38bdf8]' : 'text-[#f5f7fa]'
                      }`}
                    >
                      {cat.label}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#94a3b8]">
                    {String(cat.skills.length).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Matrix Display */}
          <div className="lg:col-span-7 border hairline bg-[#05070b] p-6 sm:p-10 min-h-[300px] flex flex-col justify-between">
            {SKILL_MATRIX.filter((c) => c.id === activeCat).map((cat) => (
              <div key={cat.id} className="space-y-8">
                <div className="flex items-center justify-between border-b hairline pb-4 font-mono text-[11px] tracking-[0.18em] uppercase">
                  <span className="text-[#38bdf8]">{cat.label}</span>
                  <span className="text-[#94a3b8]">{cat.code}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {cat.skills.map((skill, idx) => (
                    <div
                      key={skill}
                      className="border hairline px-4 py-3.5 flex items-center justify-between bg-white/[0.015]"
                    >
                      <span className="text-sm text-[#f5f7fa] font-normal">{skill}</span>
                      <span className="font-mono text-[10px] text-[#94a3b8]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <p className="font-mono text-[10px] tracking-[0.18em] text-[#94a3b8] uppercase pt-8">
              APPLIED ACROSS VENTURES, ACADEMIC FINANCE & STUDENT LEADERSHIP
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
