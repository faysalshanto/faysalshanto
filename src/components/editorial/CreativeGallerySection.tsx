'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CREATIVE_WORKS } from '@/data/portfolio';
import { ScrollReveal } from './ScrollReveal';
import Lightbox from '@/components/Lightbox';

const CATEGORIES = ['ALL', 'BRANDING', 'CAMPAIGNS', 'SOCIAL', 'EVENT', 'PRINT', 'PRODUCT'] as const;

export default function CreativeGallerySection() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('ALL');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filtered =
    activeCategory === 'ALL'
      ? CREATIVE_WORKS
      : CREATIVE_WORKS.filter((item) => item.category === activeCategory);

  const lightboxImages = filtered.map((item) => ({
    src: item.image,
    title: item.title,
    caption: `${item.org} — ${item.role}`,
  }));

  return (
    <section className="py-24 sm:py-28 px-5 sm:px-8 md:px-12 border-b hairline bg-[#0b1120]">
      <div className="max-w-7xl mx-auto space-y-12">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-6 border-b hairline pb-6">
            <div className="space-y-2">
              <span className="font-mono text-[11px] tracking-[0.22em] text-[#38bdf8] uppercase block">
                CREATIVE DIRECTION & DESIGN ARCHIVE
              </span>
              <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-tight text-[#f5f7fa]">
                VISUAL EXHIBITION
              </h2>
            </div>

            <Link
              href="/gallery"
              data-cursor="OPEN"
              className="editorial-link font-mono text-xs tracking-[0.16em] text-[#38bdf8] uppercase"
            >
              FULL GALLERY ARCHIVE <ArrowUpRight size={14} />
            </Link>
          </div>
        </ScrollReveal>

        {/* Subtle Category Filter */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              data-cursor="OPEN"
              className={`font-mono text-[10px] tracking-[0.18em] uppercase px-3.5 py-1.5 border transition-colors cursor-pointer ${
                activeCategory === cat
                  ? 'border-[#38bdf8] bg-[#38bdf8]/10 text-[#38bdf8]'
                  : 'hairline text-[#94a3b8] hover:text-[#f5f7fa]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Editorial Visual Rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => (
            <article
              key={item.id}
              className="group border hairline bg-[#05070b] flex flex-col justify-between overflow-hidden"
            >
              <button
                type="button"
                onClick={() => {
                  setLightboxIndex(idx);
                  setLightboxOpen(true);
                }}
                data-cursor="VIEW"
                className="aspect-[4/3] w-full overflow-hidden bg-[#05070b] p-3 border-b hairline cursor-pointer flex items-center justify-center"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-700"
                />
              </button>

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#94a3b8] uppercase">
                    <span className="text-[#38bdf8]">{item.org}</span>
                    <span>{item.category}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl uppercase tracking-tight text-[#f5f7fa] line-clamp-2 min-h-[2.3em]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#94a3b8] font-light leading-relaxed line-clamp-3 min-h-[3.8em]">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t hairline flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#94a3b8] uppercase">
                  <span>{item.role}</span>
                  {item.href && (
                    <Link href={item.href} className="text-[#38bdf8] hover:underline">
                      OPEN ↗
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Lightbox
        images={lightboxImages}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </section>
  );
}
