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
      className={`group fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-40 h-9 w-9 sm:h-10 sm:w-10 flex items-center justify-center border hairline bg-[#05070b]/80 backdrop-blur-md text-[#f5f7fa]/85 hover:border-[#38bdf8]/70 hover:text-[#38bdf8] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#38bdf8] transition-all duration-300 cursor-pointer ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <ArrowUp
        size={15}
        strokeWidth={1.4}
        className="transition-transform duration-300 group-hover:-translate-y-0.5"
      />
    </button>
  );
}
