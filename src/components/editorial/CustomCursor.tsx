'use client';

import React, { useEffect, useRef, useState } from 'react';

type CursorMode = 'DEFAULT' | 'VIEW' | 'EXPLORE' | 'OPEN' | 'DRAG';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>('DEFAULT');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const enableRaf = requestAnimationFrame(() => setEnabled(true));
    document.body.classList.add('custom-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest('[data-cursor]') as HTMLElement | null;
      if (cursorTarget) {
        const nextMode = (cursorTarget.getAttribute('data-cursor') || 'DEFAULT').toUpperCase() as CursorMode;
        setMode(nextMode);
      } else {
        setMode('DEFAULT');
      }
    };

    const onMouseLeave = () => setVisible(false);

    const tick = () => {
      currentX += (mouseX - currentX) * 0.22;
      currentY += (mouseY - currentY) * 0.22;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(enableRaf);
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const isLabeled = mode !== 'DEFAULT';

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[100] pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        className={`flex items-center justify-center rounded-full border transition-all duration-200 ease-out ${
          isLabeled
            ? 'h-8 px-3 bg-[#2563eb] text-[#f5f7fa] border-[#38bdf8]/60 shadow-[0_6px_20px_rgba(37,99,235,0.35)]'
            : 'h-4 w-4 bg-transparent border-white/55'
        }`}
      >
        {isLabeled ? (
          <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase whitespace-nowrap">
            {mode}
          </span>
        ) : (
          <span className="h-1 w-1 rounded-full bg-[#38bdf8]" />
        )}
      </div>
    </div>
  );
}
