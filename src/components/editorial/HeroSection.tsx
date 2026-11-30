'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { SITE_IDENTITY } from '@/data/portfolio';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const subjectLayerRef = useRef<HTMLDivElement>(null);
  const fgLayerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [settled, setSettled] = useState(false);

  // Smoothly interpolated camera rig (establishing drift + mouse + scroll depth)
  useEffect(() => {
    const settleTimer = window.setTimeout(() => setSettled(true), 220);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      return () => window.clearTimeout(settleTimer);
    }

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let targetScroll = 0;
    let curX = 0;
    let curY = 0;
    let curScroll = 0;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      if (!finePointer) return;
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const heroHeight = sectionRef.current?.offsetHeight || window.innerHeight;
      targetScroll = Math.max(0, Math.min(1, window.scrollY / heroHeight));
    };

    const tick = (time: number) => {
      // Very subtle organic aerial drift even when idle
      const idleDriftX = Math.sin(time * 0.00028) * 0.14;
      const idleDriftY = Math.cos(time * 0.00022) * 0.09;

      curX += (targetMouseX + idleDriftX - curX) * 0.045;
      curY += (targetMouseY + idleDriftY - curY) * 0.045;
      curScroll += (targetScroll - curScroll) * 0.08;

      // Plane 1: Far Background (slowest)
      if (bgLayerRef.current) {
        const bgScale = 1 + curScroll * 0.04;
        bgLayerRef.current.style.transform = `translate3d(${curX * -8}px, ${
          curY * -6 + curScroll * 28
        }px, 0) scale(${bgScale})`;
      }

      // Plane 2: Midground Subject Portrait (medium depth, no 3D face distortion)
      if (subjectLayerRef.current) {
        const subjScale = 1 + curScroll * 0.03;
        subjectLayerRef.current.style.transform = `translate3d(${curX * -14}px, ${
          curY * -10 + curScroll * 16
        }px, 0) scale(${subjScale})`;
      }

      // Plane 3: Foreground Typography & HUD (fastest parallax)
      if (fgLayerRef.current) {
        fgLayerRef.current.style.transform = `translate3d(${curX * 9}px, ${
          curY * 6 - curScroll * 24
        }px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    if (finePointer) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    rafId = requestAnimationFrame(tick);

    return () => {
      window.clearTimeout(settleTimer);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Lightweight atmospheric depth particles
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = canvasRef.current;
    if (reduced || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);
    let rafId = 0;

    const particles = Array.from({ length: 26 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.7 + Math.random() * 1.4,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -0.06 - Math.random() * 0.14,
      alpha: 0.12 + Math.random() * 0.24,
    }));

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 238, 255, ${p.alpha})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', onResize, { passive: true });
    rafId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="intro"
      ref={sectionRef}
      className="relative lg:min-h-[82vh] lg:max-h-[860px] flex flex-col justify-between pt-24 pb-8 sm:pt-28 sm:pb-10 px-5 sm:px-8 md:px-12 border-b hairline overflow-hidden [perspective:1200px]"
    >
      {/* Plane 1: Far Background Establishing Layer */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-6%] will-change-transform"
      >
        <div className="hero-camera-bg w-full h-full relative">
          {/* Architectural Grid */}
          <div
            className="absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)',
              backgroundSize: '96px 96px',
            }}
          />
          {/* Subtle Atmospheric Navy/Blue Light Sweep */}
          <div className="hero-ambient-sweep absolute -top-24 right-[8%] h-[460px] w-[460px] rounded-full bg-[#1677FF]/[0.12] blur-[150px]" />
          <div className="absolute bottom-[-10%] left-[12%] h-[360px] w-[360px] rounded-full bg-[#19BFEF]/[0.06] blur-[140px]" />
        </div>
      </div>

      {/* Plane 1.5: Atmospheric Depth Particles */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full z-[1]"
      />

      {/* Top Metadata Bar */}
      <div className="relative z-10 max-w-7xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 border-b hairline pb-4">
        <span className="type-label text-[#19BFEF] uppercase">
          / 01 — INTRO
        </span>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 type-label text-[#94a3b8] uppercase">
          <span>BASED IN // DHAKA, BANGLADESH</span>
          <span className="hidden sm:inline">•</span>
          <span>STATUS // BUILDING</span>
        </div>
      </div>

      {/* Main Typographic Stage + Layered Subject */}
      <div className="relative z-10 max-w-7xl w-full mx-auto my-auto py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Plane 3: Foreground Typography */}
        <div
          ref={fgLayerRef}
          className="lg:col-span-7 space-y-4 will-change-transform"
        >
          <h1
            className={`type-hero uppercase text-[#f5f7fa] transition-all duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              settled
                ? 'opacity-100 translate-y-0 [clip-path:inset(0_0_0%_0)]'
                : 'opacity-0 translate-y-8 [clip-path:inset(0_0_24%_0)]'
            }`}
          >
            FAYSAL.
          </h1>

          <div
            className={`space-y-1.5 transition-all duration-1000 delay-150 ease-out ${
              settled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <p className="font-mono text-xs sm:text-sm tracking-[0.16em] text-[#f5f7fa]/90 uppercase">
              Ibne Safir Shanto
            </p>
            <p className="type-label text-[#19BFEF] uppercase">
              {SITE_IDENTITY.descriptor}
            </p>
          </div>

          <p
            className={`max-w-xl type-body text-[#94a3b8] pt-1 transition-all duration-1000 delay-300 ease-out ${
              settled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            {SITE_IDENTITY.heroCopy}
          </p>

          {/* Primary CTA & Secondary Action */}
          <div
            className={`flex flex-wrap items-center gap-4 pt-3 transition-all duration-1000 delay-300 ease-out ${
              settled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <a
              href="#work"
              data-cursor="EXPLORE"
              className="inline-flex items-center gap-2 bg-[#1677FF] hover:bg-[#19BFEF] hover:text-[#05070b] text-[#f5f7fa] font-mono text-xs tracking-[0.14em] uppercase px-5 py-3 transition-colors"
            >
              <span>EXPLORE WORK</span>
              <ArrowRight size={14} />
            </a>
            <a
              href="#contact"
              className="editorial-link font-mono text-xs tracking-[0.14em] text-[#94a3b8] hover:text-[#f5f7fa] uppercase px-2 py-2"
            >
              GET IN TOUCH
            </a>
          </div>
        </div>

        {/* Plane 2: Midground Subject Portrait (Integrated Cutout in Dark Navy Scene, No Boxy Card) */}
        <div
          ref={subjectLayerRef}
          className="lg:col-span-5 flex flex-col items-center lg:items-end gap-2 will-change-transform relative"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-8 rounded-full bg-[#1677FF]/[0.16] blur-[80px]"
          />
          <div
            className="hero-camera-subject relative w-full max-w-[250px] sm:max-w-[290px] lg:max-w-[340px] aspect-[717/920] overflow-hidden group"
          >
            <img
              src="/faysal-portrait-cutout.png"
              alt="Faysal Ibne Safir Shanto"
              className="w-full h-full object-contain object-bottom drop-shadow-[0_24px_48px_rgba(37,99,235,0.22)] group-hover:scale-[1.02] transition-transform duration-700"
            />
            {/* Seamless Bottom Atmospheric Fade into #05070b */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#05070b] via-[#05070b]/60 to-transparent" />
            <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#f5f7fa]/85 uppercase">
              <span>BBA // FINANCE</span>
              <span className="text-[#19BFEF]">BUBT</span>
            </div>
          </div>

          <div
            className={`font-mono text-[10px] tracking-[0.18em] text-[#94a3b8] uppercase space-y-1 lg:text-right transition-opacity duration-1000 delay-500 ${
              settled ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <p>FOCUS // FINANCE × BUSINESS × MARKETING</p>
            <p>2026 EDITION // PORTFOLIO EXHIBITION</p>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="relative z-10 max-w-7xl w-full mx-auto flex items-center justify-between border-t hairline pt-4">
        <a
          href="#manifesto"
          className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.2em] text-[#94a3b8] hover:text-[#19BFEF] transition-colors uppercase"
        >
          <ArrowDown size={14} className="animate-bounce" />
          <span>SCROLL TO EXPLORE</span>
        </a>
        <span className="font-mono text-[11px] tracking-[0.18em] text-[#94a3b8] uppercase hidden sm:inline">
          DHAKA, BD
        </span>
      </div>
    </section>
  );
}
