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
    <section className="py-24 sm:py-28 px-5 sm:px-8 md:px-12 border-b hairline bg-[#0a0c11]">
      <div className="max-w-7xl mx-auto space-y-12">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-6 border-b hairline pb-6">
            <div className="space-y-2">
              <span className="font-mono text-[11px] tracking-[0.22em] text-[#22d3ee] uppercase block">
                CREATIVE DIRECTION & DESIGN ARCHIVE
              </span>
              <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-tight text-[#ededf0]">
                VISUAL EXHIBITION
              </h2>
            </div>

            <Link
              href="/gallery"
              data-cursor="OPEN"
              className="editorial-link font-mono text-xs tracking-[0.16em] text-[#22d3ee] uppercase"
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
                  ? 'border-[#22d3ee] bg-[#22d3ee]/10 text-[#22d3ee]'
                  : 'hairline text-[#8b92a5] hover:text-[#ededf0]'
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
              className="group border hairline bg-[#08090c] flex flex-col justify-between overflow-hidden"
            >
              <button
                type="button"
                onClick={() => {
                  setLightboxIndex(idx);
                  setLightboxOpen(true);
                }}
                data-cursor="VIEW"
                className="aspect-[16/10] w-full overflow-hidden bg-[#0c0e14] border-b hairline cursor-pointer text-left"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </button>

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#8b92a5] uppercase">
                    <span className="text-[#22d3ee]">{item.org}</span>
                    <span>{item.category}</span>
                  </div>
                  <h3 className="font-display text-2xl uppercase tracking-tight text-[#ededf0]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#8b92a5] font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t hairline flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#8b92a5] uppercase">
                  <span>{item.role}</span>
                  {item.href && (
                    <Link href={item.href} className="text-[#22d3ee] hover:underline">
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
