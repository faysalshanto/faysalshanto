'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { X, ArrowUpRight } from 'lucide-react';
import { SITE_IDENTITY } from '@/data/portfolio';

const NAV_ITEMS = [
  { label: 'ABOUT', href: '#about', index: '02' },
  { label: 'EXPERIENCE', href: '#experience', index: '03' },
  { label: 'LEADERSHIP', href: '#leadership', index: '04' },
  { label: 'VENTURES', href: '#ventures', index: '05' },
  { label: 'WORK', href: '#work', index: '06' },
  { label: 'CONTACT', href: '#contact', index: '08' },
];

const ARCHIVE_LINKS = [
  { label: 'Voice of Business (27 Assets)', href: '/voice-of-business' },
  { label: 'Visual Archive Gallery', href: '/gallery' },
  { label: 'Writing & Insights', href: '/blog' },
];

export default function FloatingNav() {
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setCompact(y > 60);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.round((y / docHeight) * 100)) : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          compact ? 'pt-3 px-4 sm:px-6' : 'pt-5 px-4 sm:px-8'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className={`mx-auto flex items-center justify-between transition-all duration-500 border hairline backdrop-blur-xl ${
            compact
              ? 'max-w-5xl rounded-full bg-[#08090c]/85 px-5 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
              : 'max-w-7xl rounded-2xl bg-[#08090c]/55 px-6 py-3.5'
          }`}
        >
          {/* Identity */}
          <Link
            href="#intro"
            data-cursor="OPEN"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22d3ee] rounded-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#22d3ee] transition-transform duration-300 group-hover:scale-150" />
            <span className="font-mono text-xs tracking-[0.18em] text-[#ededf0] font-medium uppercase">
              {SITE_IDENTITY.shortName}
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-cursor="OPEN"
                className="editorial-link font-mono text-[11px] tracking-[0.16em] text-[#8b92a5] hover:text-[#ededf0] transition-colors uppercase"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right: Progress + Index Trigger */}
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-block font-mono text-[10px] tracking-[0.18em] text-[#8b92a5]">
              {String(scrollProgress).padStart(2, '0')}%
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              data-cursor="OPEN"
              aria-label="Open navigation index"
              className="inline-flex items-center gap-2 rounded-full border hairline bg-white/[0.03] hover:bg-white/[0.08] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.18em] text-[#ededf0] transition-colors uppercase cursor-pointer"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#22d3ee]" />
              INDEX
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen Index / Mobile Navigation Overlay */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site Index"
          className="fixed inset-0 z-[80] bg-[#08090c]/98 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-10 md:p-14 overflow-y-auto"
        >
          <div className="flex items-center justify-between border-b hairline pb-5">
            <span className="font-mono text-xs tracking-[0.2em] text-[#22d3ee] uppercase">
              INDEX // {SITE_IDENTITY.name}
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation index"
              className="inline-flex items-center gap-2 rounded-full border hairline px-4 py-2 font-mono text-xs tracking-[0.18em] text-[#ededf0] hover:border-[#22d3ee] transition-colors cursor-pointer"
            >
              CLOSE <X size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-10 my-auto">
            <div className="lg:col-span-7 space-y-2">
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#8b92a5] uppercase mb-4">
                SECTIONS
              </p>
              <ul className="divide-y hairline border-y hairline">
                {[
                  { label: 'INTRO', href: '#intro', index: '01' },
                  ...NAV_ITEMS.slice(0, 5),
                  { label: 'ACHIEVEMENTS', href: '#achievements', index: '07' },
                  { label: 'CONTACT', href: '#contact', index: '08' },
                ].map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-center justify-between py-3.5 sm:py-4 text-[#ededf0] hover:text-[#22d3ee] transition-colors"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-[#8b92a5] group-hover:text-[#22d3ee]">
                          / {item.index}
                        </span>
                        <span className="font-display text-3xl sm:text-5xl tracking-tight uppercase">
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight
                        size={20}
                        className="text-[#8b92a5] group-hover:text-[#22d3ee] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#8b92a5] uppercase">
                  DEDICATED ARCHIVES
                </p>
                <div className="space-y-3">
                  {ARCHIVE_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between border hairline rounded-xl px-4 py-3.5 text-sm text-[#ededf0] hover:border-[#22d3ee]/60 hover:text-[#22d3ee] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight size={16} />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border-t hairline pt-6">
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#8b92a5] uppercase">
                  DIRECT
                </p>
                <a
                  href={`mailto:${SITE_IDENTITY.email}`}
                  className="block font-mono text-sm text-[#22d3ee] hover:underline break-all"
                >
                  {SITE_IDENTITY.email}
                </a>
                <p className="font-mono text-xs text-[#8b92a5]">{SITE_IDENTITY.location}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t hairline pt-5 font-mono text-[11px] tracking-[0.16em] text-[#8b92a5]">
            <span>{SITE_IDENTITY.descriptor}</span>
            <span>© 2026 {SITE_IDENTITY.name}</span>
          </div>
        </div>
      )}
    </>
  );
}
