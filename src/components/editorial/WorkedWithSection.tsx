'use client';

import React from 'react';
import { ScrollReveal } from './ScrollReveal';

interface WorkedWithEntry {
  id: string;
  name: string;
  context: string;
  mark: React.ReactNode;
}

const WORKED_WITH_ENTITIES: WorkedWithEntry[] = [
  {
    id: '10ms',
    name: '10 Minute School',
    context: 'Campus Ambassador Mgmt',
    mark: (
      <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6" aria-hidden="true">
        <rect x="3" y="5" width="26" height="22" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 12V20M14 14.5C14 13.1 15.1 12 16.5 12C17.9 12 19 13.1 19 14.5V17.5C19 18.9 17.9 20 16.5 20C15.1 20 14 18.9 14 17.5V14.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="23" cy="12.5" r="1.25" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'zyvora',
    name: 'Zyvora Creative',
    context: 'Chief Marketing Officer',
    mark: (
      <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6" aria-hidden="true">
        <path d="M6 9H24L8 23H26" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" strokeLinejoin="miter" />
        <circle cx="25" cy="9" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'flowmingo',
    name: 'Flowmingo AI',
    context: 'Sales Growth Partner',
    mark: (
      <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6" aria-hidden="true">
        <path d="M7 22C7 14.5 12.5 9 20 9H25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M12 22C12 17.5 15.5 14 20 14H24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="24" cy="9" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'elevetr',
    name: 'Elevetr AI',
    context: 'Marketing & Content',
    mark: (
      <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6" aria-hidden="true">
        <path d="M16 5L25 14H19V26H13V14H7L16 5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'bubtbc',
    name: 'BUBT Business Club',
    context: 'Media & Publication',
    mark: (
      <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6" aria-hidden="true">
        <rect x="6" y="6" width="20" height="20" stroke="currentColor" strokeWidth="1.5" />
        <path d="M11 11H17.5C19.2 11 20.5 12 20.5 13.5C20.5 15 19.2 16 17.5 16H11V11ZM11 16H18.5C20.2 16 21.5 17.1 21.5 18.6C21.5 20.1 20.2 21 18.5 21H11V16Z" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    id: 'hult',
    name: 'EF Hult Prize at BUBT',
    context: 'Marketing & Comms Wing',
    mark: (
      <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6" aria-hidden="true">
        <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 10.5V21.5M20 10.5V21.5M12 16H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'bubt-cgo',
    name: 'BUBT Career Guidance',
    context: 'Media & Marketing',
    mark: (
      <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6" aria-hidden="true">
        <path d="M6 23L16 7L26 23H6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M16 13V19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'basis',
    name: "BASIS Students' Forum",
    context: 'Tech & Industry Programs',
    mark: (
      <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6" aria-hidden="true">
        <path d="M11 10L5 16L11 22M21 10L27 16L21 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18 8L14 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'leo',
    name: 'Leo Club Dhaka Century+',
    context: 'Treasurer & Service',
    mark: (
      <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6" aria-hidden="true">
        <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12.5 11V20.5H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'space-camp',
    name: 'Space Innovation Camp',
    context: 'Crew Facilitator',
    mark: (
      <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6" aria-hidden="true">
        <ellipse cx="16" cy="16" rx="11" ry="4.5" transform="rotate(-25 16 16)" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="16" cy="16" r="3" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
];

export default function WorkedWithSection() {
  return (
    <section
      id="worked-with"
      aria-labelledby="worked-with-heading"
      className="py-16 sm:py-20 px-5 sm:px-8 md:px-12 border-b hairline bg-[#05070b]"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        <ScrollReveal>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b hairline pb-4">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-[#19BFEF]" aria-hidden="true" />
              <h2
                id="worked-with-heading"
                className="font-mono text-[11px] tracking-[0.22em] text-[#94a3b8] uppercase"
              >
                WORKED WITH
              </h2>
            </div>
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#94a3b8]/70 uppercase">
              ORGANIZATIONS · BRANDS · INITIATIVES
            </span>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-l hairline">
            {WORKED_WITH_ENTITIES.map((entity) => (
              <div
                key={entity.id}
                className="group border-r border-b hairline bg-[#05070b] hover:bg-[#0b1120] px-5 py-6 sm:px-6 sm:py-7 flex flex-col justify-between gap-4 transition-colors duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="text-[#94a3b8]/70 group-hover:text-[#f5f7fa] transition-colors duration-300">
                    {entity.mark}
                  </div>
                  <span
                    className="w-1 h-1 rounded-full bg-white/10 group-hover:bg-[#19BFEF] transition-colors duration-300"
                    aria-hidden="true"
                  />
                </div>
                <div className="space-y-1">
                  <p className="font-display text-sm sm:text-base uppercase tracking-wide text-[#cbd5e1] group-hover:text-[#f5f7fa] transition-colors duration-300">
                    {entity.name}
                  </p>
                  <p className="font-mono text-[9px] tracking-[0.16em] text-[#94a3b8]/75 group-hover:text-[#19BFEF]/85 uppercase transition-colors duration-300">
                    {entity.context}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
