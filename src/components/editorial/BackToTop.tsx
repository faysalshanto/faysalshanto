'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      data-cursor="OPEN"
      aria-label="Back to top"
      className={`fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 inline-flex items-center gap-2 rounded-full border border-[#2563eb]/40 bg-[#0b1120]/90 backdrop-blur-md px-4 py-2.5 font-mono text-[11px] tracking-[0.16em] text-[#f5f7fa] hover:border-[#38bdf8] hover:text-[#38bdf8] shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-all duration-300 uppercase cursor-pointer ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <span className="hidden sm:inline">BACK TO TOP</span>
      <ArrowUp size={14} />
    </button>
  );
}
