'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '@/data/portfolio';
import { ScrollReveal, SectionHeader } from './ScrollReveal';

export default function ProjectsSection() {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollRail = (direction: 'prev' | 'next') => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.min(520, el.clientWidth * 0.75);
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section id="work" className="py-24 sm:py-32 px-5 sm:px-8 md:px-12 border-b hairline overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        <ScrollReveal>
          <SectionHeader
            code="/ 06 — WORK"
            meta="SELECTED PROJECTS & EXPLORATIONS"
            title="SELECTED WORK"
          />
        </ScrollReveal>

        {/* Rail Controls (Desktop) */}
        <div className="hidden md:flex items-center justify-between border-b hairline pb-4">
          <span className="font-mono text-[11px] tracking-[0.18em] text-[#94a3b8] uppercase">
            HORIZONTAL EXPLORATION // {PROJECTS.length} PROJECTS
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollRail('prev')}
              aria-label="Previous project"
              data-cursor="DRAG"
              className="p-2.5 border hairline hover:border-[#38bdf8] text-[#f5f7fa] hover:text-[#38bdf8] transition-colors cursor-pointer"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => scrollRail('next')}
              aria-label="Next project"
              data-cursor="DRAG"
              className="p-2.5 border hairline hover:border-[#38bdf8] text-[#f5f7fa] hover:text-[#38bdf8] transition-colors cursor-pointer"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Desktop Horizontal Track / Mobile Vertical Stack */}
        <div
          ref={railRef}
          data-cursor="DRAG"
          className="flex flex-col md:flex-row gap-6 md:overflow-x-auto md:snap-x md:snap-mandatory no-scrollbar pb-2"
        >
          {PROJECTS.map((project) => {
            const cardInner = (
              <div className="group border hairline bg-[#0b1120] hover:border-[#38bdf8]/50 transition-colors duration-500 flex flex-col justify-between h-full">
                <div className="p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#94a3b8] uppercase">
                    <span className="text-[#38bdf8]">PROJECT {project.number}</span>
                    <span>{project.year}</span>
                  </div>

                  <div className="aspect-[16/10] overflow-hidden border hairline bg-[#05070b] p-3 flex items-center justify-center">
                    <img
                      src={project.previewImage}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-700"
                    />
                  </div>

                  <div className="space-y-2 pt-1">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#94a3b8] uppercase block">
                      {project.category}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-[#f5f7fa] group-hover:text-[#38bdf8] transition-colors leading-[0.98] line-clamp-2 min-h-[2.4em]">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#94a3b8] font-light leading-relaxed line-clamp-3 min-h-[4.2em]">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 py-4 border-t hairline flex items-center justify-between font-mono text-[11px] tracking-[0.16em] uppercase">
                  <span className="text-[#94a3b8] truncate pr-3">{project.role}</span>
                  <span className="inline-flex items-center gap-1.5 text-[#38bdf8] shrink-0">
                    {project.actionLabel} <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            );

            return (
              <div
                key={project.id}
                className="w-full md:w-[440px] lg:w-[480px] shrink-0 md:snap-start"
              >
                {project.href ? (
                  project.external ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor={project.actionLabel}
                      className="block h-full"
                    >
                      {cardInner}
                    </a>
                  ) : (
                    <Link
                      href={project.href}
                      data-cursor={project.actionLabel}
                      className="block h-full"
                    >
                      {cardInner}
                    </Link>
                  )
                ) : (
                  cardInner
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
