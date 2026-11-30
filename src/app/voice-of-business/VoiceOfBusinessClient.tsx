'use client';

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { showcaseItems, FilterCategory } from './data';
import CustomCursor from '@/components/editorial/CustomCursor';
import BackToTop from '@/components/editorial/BackToTop';
import { SITE_IDENTITY } from '@/data/portfolio';

const FILTER_OPTIONS: FilterCategory[] = [
  'All',
  'Print & Venue',
  'Social & Campaigns',
  'Awards & Speakers',
];

const SELECTED_HIGHLIGHT_IDS = [
  'vob-brand-logo',
  'grand-finale-stage',
  'champion-award-card',
];

export default function VoiceOfBusinessClient() {
  const [selectedFilter, setSelectedFilter] = useState<FilterCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedFilter === 'All') return showcaseItems;
    return showcaseItems.filter((item) => item.filterGroup === selectedFilter);
  }, [selectedFilter]);

  const filterCounts = useMemo(() => {
    return {
      All: showcaseItems.length,
      'Print & Venue': showcaseItems.filter((i) => i.filterGroup === 'Print & Venue').length,
      'Social & Campaigns': showcaseItems.filter((i) => i.filterGroup === 'Social & Campaigns').length,
      'Awards & Speakers': showcaseItems.filter((i) => i.filterGroup === 'Awards & Speakers').length,
    };
  }, []);

  const highlights = useMemo(() => {
    const matched = showcaseItems.filter((item) =>
      SELECTED_HIGHLIGHT_IDS.some((id) => item.id.includes(id))
    );
    return matched.length >= 3 ? matched.slice(0, 3) : showcaseItems.slice(0, 3);
  }, []);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const handlePrev = useCallback(() => {
    if (lightboxIndex === null || filteredItems.length <= 1) return;
    setLightboxIndex((prev) => (prev! - 1 + filteredItems.length) % filteredItems.length);
  }, [lightboxIndex, filteredItems.length]);

  const handleNext = useCallback(() => {
    if (lightboxIndex === null || filteredItems.length <= 1) return;
    setLightboxIndex((prev) => (prev! + 1) % filteredItems.length);
  }, [lightboxIndex, filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') handlePrev();
      else if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxIndex, closeLightbox, handlePrev, handleNext]);

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div className="min-h-screen bg-[#05070b] text-[#f5f7fa] relative overflow-x-hidden">
      <div className="film-grain" aria-hidden="true" />
      <CustomCursor />

      {/* Minimal Case Study Header */}
      <header className="fixed top-0 left-0 right-0 z-40 pt-4 px-4 sm:px-8">
        <nav
          aria-label="Case study navigation"
          className="max-w-7xl mx-auto flex items-center justify-between border hairline bg-[#05070b]/85 backdrop-blur-xl rounded-full px-4 sm:px-6 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#94a3b8] hover:text-[#19BFEF] transition-colors uppercase"
          >
            <ArrowLeft size={14} />
            <span>BACK TO PORTFOLIO</span>
          </Link>

          <span className="hidden md:inline-block font-mono text-[11px] tracking-[0.16em] text-[#94a3b8] uppercase">
            CASE STUDY // BUBT BUSINESS CLUB
          </span>

          <Link
            href="/#contact"
            className="font-mono text-[11px] tracking-[0.14em] text-[#f5f7fa] hover:text-[#19BFEF] transition-colors uppercase"
          >
            CONTACT ↗
          </Link>
        </nav>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-12 pt-28 pb-20 space-y-24">
        {/* 01 — HERO */}
        <section className="space-y-8 border-b hairline pb-14">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b hairline pb-4">
            <span className="type-label text-[#19BFEF] uppercase">01 — HERO // CASE STUDY</span>
            <span className="type-label text-[#94a3b8] uppercase">
              BUBT BUSINESS CLUB • 27 PRODUCTION ASSETS
            </span>
          </div>

          <h1 className="type-statement uppercase text-[#f5f7fa] max-w-4xl">
            VOICE OF BUSINESS —{' '}
            <span className="text-[#19BFEF]">COMPLETE VISUAL IDENTITY</span> &amp; CAMPAIGN DESIGN
          </h1>

          <p className="type-body text-[#94a3b8] max-w-3xl">
            Spearheaded by <span className="text-[#f5f7fa]">Faysal Ibne Safir Shanto</span> as{' '}
            <span className="text-[#19BFEF]">Media &amp; Publication Secretary</span>, serving as{' '}
            <span className="text-[#19BFEF]">Lead Visual Strategist &amp; Brand Identity Designer</span>.
            Directed the complete end-to-end visual identity, stage branding, digital promotional
            campaigns, and high-format print collaterals for BUBT Business Club’s signature
            intra-university public speaking and corporate communication competition.
          </p>
        </section>

        {/* 02 — PROJECT OVERVIEW & 03 — ROLE & RESPONSIBILITY */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-b hairline pb-16">
          <div className="lg:col-span-6 border hairline bg-[#0b1120] p-6 sm:p-8 space-y-4">
            <span className="type-label text-[#19BFEF] uppercase block">
              02 — PROJECT OVERVIEW
            </span>
            <h2 className="type-card uppercase text-[#f5f7fa]">
              Voice of Business (VOB) — BUBT Business Club
            </h2>
            <p className="type-body text-[#94a3b8]">
              Voice of Business (VOB) is BUBT Business Club’s flagship campus platform dedicated to
              public speaking, anchoring, and corporate communication—transforming classroom
              intellect into real-world professional confidence and career readiness aligned with
              global SDGs.
            </p>
          </div>

          <div className="lg:col-span-6 border hairline bg-[#0b1120] p-6 sm:p-8 space-y-4">
            <span className="type-label text-[#19BFEF] uppercase block">
              03 — ROLE &amp; RESPONSIBILITY
            </span>
            <h2 className="type-card uppercase text-[#f5f7fa]">
              Media &amp; Publication Secretary
            </h2>
            <p className="font-mono text-xs text-[#19BFEF] uppercase">
              Lead Visual Strategist &amp; Brand Identity Designer
            </p>
            <p className="type-body text-[#94a3b8]">
              Owned the visual direction from initial teaser launch through registration urgency,
              grooming sessions, Round 1 macroeconomic case briefs, panel discussions, and the
              Grand Finale stage.
            </p>
          </div>
        </section>

        {/* 04 — CREATIVE SCOPE */}
        <section className="space-y-8 border-b hairline pb-16">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b hairline pb-4">
            <span className="type-label text-[#19BFEF] uppercase">04 — CREATIVE SCOPE</span>
            <span className="type-label text-[#94a3b8] uppercase">
              END-TO-END VISUAL IDENTITY SYSTEM
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: 'Brandmark & Core Identity',
                desc: 'Master emblem, typography hierarchy, and unified color language.',
              },
              {
                title: 'Stage & Venue Prints',
                desc: 'Grand Finale backdrops, panel banners, X-banners, and VIP invitations.',
              },
              {
                title: 'Social & Urgency Campaigns',
                desc: 'Launch posters, countdowns, SDG briefs, and registration milestones.',
              },
              {
                title: 'Awards & Speaker Suite',
                desc: 'Champion, Runner-Up, Chief Guest, Session Chair, and jury visuals.',
              },
            ].map((scope) => (
              <div
                key={scope.title}
                className="border hairline bg-[#0b1120] p-5 space-y-2"
              >
                <h3 className="type-card uppercase text-[#f5f7fa]">{scope.title}</h3>
                <p className="text-sm text-[#94a3b8] leading-relaxed">{scope.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 05 — PRODUCTION ASSETS (27 ASSETS, EQUAL CARDS, OBJECT-CONTAIN) */}
        <section className="space-y-8 border-b hairline pb-16">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b hairline pb-4">
            <div className="space-y-2">
              <span className="type-label text-[#19BFEF] uppercase block">
                05 — PRODUCTION ASSETS
              </span>
              <h2 className="type-section uppercase text-[#f5f7fa]">
                27 PRODUCTION CREATIVES
              </h2>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {FILTER_OPTIONS.map((cat) => {
                const active = selectedFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedFilter(cat)}
                    className={`font-mono text-[11px] tracking-[0.12em] uppercase px-3.5 py-2 border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#19BFEF] bg-[#1677FF]/20 text-[#f5f7fa]'
                        : 'hairline text-[#94a3b8] hover:text-[#f5f7fa]'
                    }`}
                  >
                    {cat} ({filterCounts[cat]})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredItems.map((item, idx) => (
              <article
                key={item.id}
                className="group border hairline bg-[#0b1120] flex flex-col justify-between h-full overflow-hidden hover:border-[#19BFEF]/50 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  data-cursor="VIEW"
                  aria-label={`View ${item.title}`}
                  className="aspect-[4/3] w-full bg-[#05070b] p-3 border-b hairline flex items-center justify-center overflow-hidden cursor-pointer"
                >
                  <img
                    src={`/voice-of-business/${encodeURIComponent(item.filename)}`}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </button>

                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] uppercase">
                      <span className="text-[#19BFEF] truncate">{item.category}</span>
                      <span className="text-[#94a3b8] shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="type-card uppercase text-[#f5f7fa] line-clamp-2 min-h-[2.3em]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#94a3b8] leading-relaxed line-clamp-3 min-h-[3.8em]">
                      {item.description}
                    </p>
                  </div>

                  <p className="pt-2 border-t hairline font-mono text-[10px] tracking-[0.12em] text-[#94a3b8] uppercase truncate">
                    {item.format}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 06 — SELECTED HIGHLIGHTS */}
        <section className="space-y-8 border-b hairline pb-16">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b hairline pb-4">
            <span className="type-label text-[#19BFEF] uppercase">06 — SELECTED HIGHLIGHTS</span>
            <span className="type-label text-[#94a3b8] uppercase">CORE IDENTITY ANCHORS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {highlights.map((item) => (
              <div
                key={`hl-${item.id}`}
                className="border hairline bg-[#0b1120] p-4 space-y-3"
              >
                <div className="aspect-[16/10] bg-[#05070b] p-2 border hairline flex items-center justify-center">
                  <img
                    src={`/voice-of-business/${encodeURIComponent(item.filename)}`}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="type-card uppercase text-[#f5f7fa]">{item.title}</h3>
                <p className="text-xs text-[#94a3b8] leading-relaxed">{item.format}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 07 — OUTCOME / IMPACT */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5 border-b hairline pb-16">
          <div className="border hairline bg-[#0b1120] p-6 space-y-2">
            <span className="type-label text-[#19BFEF] uppercase">07 — OUTCOME // DELIVERABLES</span>
            <p className="type-statement text-[#f5f7fa]">27</p>
            <p className="text-sm text-[#94a3b8]">
              Production creatives delivered across print, stage, digital, and award formats.
            </p>
          </div>
          <div className="border hairline bg-[#0b1120] p-6 space-y-2">
            <span className="type-label text-[#19BFEF] uppercase">SYSTEM CONSISTENCY</span>
            <p className="type-card uppercase text-[#f5f7fa]">Unified Brand Language</p>
            <p className="text-sm text-[#94a3b8]">
              Seamless visual continuity from announcement posters to Grand Finale stage screens.
            </p>
          </div>
          <div className="border hairline bg-[#0b1120] p-6 space-y-2">
            <span className="type-label text-[#19BFEF] uppercase">CAMPUS REACH</span>
            <p className="type-card uppercase text-[#f5f7fa]">University-Wide Engagement</p>
            <p className="text-sm text-[#94a3b8]">
              Supported participant recruitment, grooming workshops, competitive rounds, and finale.
            </p>
          </div>
        </section>

        {/* 08 — FINAL CTA */}
        <section className="border hairline bg-[#0b1120] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="type-label text-[#19BFEF] uppercase block">08 — FINAL CTA</span>
            <h2 className="type-section uppercase text-[#f5f7fa]">
              EXPLORE MORE WORK OR START A CONVERSATION.
            </h2>
            <p className="type-body text-[#94a3b8]">
              Return to the main portfolio to explore ventures, finance &amp; leadership roles, or
              reach out directly.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/#contact"
              data-cursor="OPEN"
              className="inline-flex items-center gap-2 bg-[#1677FF] hover:bg-[#19BFEF] hover:text-[#05070b] text-[#f5f7fa] font-mono text-xs tracking-[0.14em] uppercase px-5 py-3 transition-colors"
            >
              GET IN TOUCH <ArrowUpRight size={14} />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 border hairline hover:border-[#19BFEF] text-[#f5f7fa] font-mono text-xs tracking-[0.14em] uppercase px-5 py-3 transition-colors"
            >
              MAIN PORTFOLIO
            </Link>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t hairline py-10 px-5 sm:px-8 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.14em] text-[#94a3b8] uppercase">
          <span>{SITE_IDENTITY.name}</span>
          <span>© 2026 {SITE_IDENTITY.name}</span>
        </div>
      </footer>

      <BackToTop />

      {/* Full-Screen Uncropped Lightbox */}
      {currentItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
          onClick={closeLightbox}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const diff = endX - touchStartX.current;
            if (diff > 50) handlePrev();
            else if (diff < -50) handleNext();
            touchStartX.current = null;
          }}
          className="fixed inset-0 z-[90] bg-[#05070b]/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8 select-none"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-xs tracking-[0.16em] text-[#19BFEF] uppercase">
              {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
              {String(filteredItems.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="inline-flex items-center gap-2 border hairline px-3.5 py-1.5 font-mono text-xs tracking-[0.14em] text-[#f5f7fa] hover:border-[#19BFEF] transition-colors cursor-pointer"
            >
              CLOSE <X size={14} />
            </button>
          </div>

          {/* Centered Uncropped Image */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex-1 flex items-center justify-center my-4 min-h-0"
          >
            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous asset"
                className="hidden sm:flex absolute left-0 md:left-4 p-3 rounded-full border hairline bg-[#0b1120]/90 text-[#f5f7fa] hover:border-[#19BFEF] transition-colors cursor-pointer"
              >
                <ChevronLeft size={20} />
              </button>
            )}

            <img
              src={`/voice-of-business/${encodeURIComponent(currentItem.filename)}`}
              alt={currentItem.title}
              className="max-h-[72vh] max-w-full w-auto object-contain border hairline bg-[#05070b]"
            />

            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next asset"
                className="hidden sm:flex absolute right-0 md:right-4 p-3 rounded-full border hairline bg-[#0b1120]/90 text-[#f5f7fa] hover:border-[#19BFEF] transition-colors cursor-pointer"
              >
                <ChevronRight size={20} />
              </button>
            )}
          </div>

          {/* Caption */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl mx-auto text-center space-y-1"
          >
            <h4 className="type-card uppercase text-[#f5f7fa]">{currentItem.title}</h4>
            <p className="text-xs sm:text-sm text-[#94a3b8]">{currentItem.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}
