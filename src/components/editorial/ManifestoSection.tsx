'use client';

import React, { useEffect, useRef, useState } from 'react';

const STATEMENT_LINES = [
  "I DON'T JUST",
  'MAKE CONTENT.',
  'I BUILD',
  'IDENTITIES,',
  'COMMUNITIES',
  'AND VENTURES.',
];

export default function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      const raf = requestAnimationFrame(() => setProgress(1));
      return () => cancelAnimationFrame(raf);
    }

    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.15;
      const raw = (start - rect.top) / (start - end + rect.height * 0.35);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const allWords = STATEMENT_LINES.flatMap((line, lineIdx) =>
    line.split(' ').map((word) => ({ word, lineIdx }))
  );

  let wordCursor = 0;

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-5 sm:px-8 md:px-12 border-b hairline"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex items-center justify-between type-label text-[#94a3b8] uppercase">
          <span className="text-[#19BFEF]">MANIFESTO // 2026</span>
          <span>FINANCE × BUSINESS × STRATEGY</span>
        </div>

        <div className="space-y-1.5 sm:space-y-2">
          {STATEMENT_LINES.map((line, lineIdx) => {
            const words = line.split(' ');
            const isAccentLine = lineIdx >= 2;
            return (
              <p
                key={lineIdx}
                className={`type-statement uppercase flex flex-wrap gap-x-[0.24em] ${
                  isAccentLine ? 'text-[#f5f7fa]' : 'text-[#94a3b8]'
                }`}
              >
                {words.map((word, wIdx) => {
                  const idx = wordCursor++;
                  const threshold = idx / Math.max(1, allWords.length);
                  const active = progress >= threshold * 0.85;
                  return (
                    <span
                      key={`${lineIdx}-${wIdx}`}
                      className={`transition-all duration-500 ${
                        active
                          ? isAccentLine && lineIdx === 5
                            ? 'text-[#19BFEF] opacity-100 translate-y-0'
                            : 'opacity-100 translate-y-0'
                          : 'opacity-20 translate-y-2'
                      }`}
                    >
                      {word}
                    </span>
                  );
                })}
              </p>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-6 border-t hairline">
          <p className="md:col-span-7 type-body text-[#94a3b8]">
            I work across finance, business, marketing, branding, creativity and technology —
            turning ideas into meaningful projects, communities and digital experiences.
          </p>
          <div className="md:col-span-5 flex md:justify-end items-end">
            <span className="type-label text-[#94a3b8] uppercase">
              MULTIDISCIPLINARY DIRECTION // DHAKA
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
