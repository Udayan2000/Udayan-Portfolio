'use client';

import React, { useEffect, useRef } from 'react';

export function HeroScrollBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      el.style.setProperty('--scroll-p', '0');
      return;
    }

    let rafId: number | null = null;

    const updateScrollProgress = () => {
      rafId = null;
      const node = containerRef.current;
      if (!node) return;

      const parent = node.parentElement;
      const height = parent ? parent.offsetHeight : window.innerHeight;
      const maxScroll = Math.max(height * 0.9, 450);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      node.style.setProperty('--scroll-p', progress.toFixed(4));
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateScrollProgress);
    };

    updateScrollProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ '--scroll-p': '0' } as React.CSSProperties}
      className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden"
    >
      {/* 1. Layered Studio Aurora & Spotlight (Scroll depth shift) */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform: 'translate3d(0, calc(var(--scroll-p, 0) * 140px), 0)',
          opacity: 'calc(1 - var(--scroll-p, 0) * 0.35)',
        }}
      >
        <div className="absolute inset-x-0 -top-10 h-[620px] bg-[radial-gradient(ellipse_80%_55%_at_50%_0%,rgba(6,182,212,0.2),transparent_70%)] dark:bg-[radial-gradient(ellipse_80%_55%_at_50%_0%,rgba(6,182,212,0.26),transparent_70%)]" />
        <div
          className="absolute -top-20 left-[10%] w-[440px] h-[440px] rounded-full bg-[#0219ac]/[0.08] dark:bg-[#0219ac]/22 blur-[110px]"
          style={{
            transform: 'translate3d(calc(var(--scroll-p, 0) * 60px), 0, 0)',
          }}
        />
        <div
          className="absolute top-12 right-[10%] w-[420px] h-[420px] rounded-full bg-[#06b6d4]/[0.14] dark:bg-[#06b6d4]/20 blur-[110px]"
          style={{
            transform: 'translate3d(calc(var(--scroll-p, 0) * -60px), 0, 0)',
          }}
        />
      </div>

      {/* 2. Architectural Blueprint Grid + Micro Dot Matrix (Parallax plane) */}
      <div
        className="absolute -inset-y-24 inset-x-0 will-change-transform"
        style={{
          transform: 'translate3d(0, calc(var(--scroll-p, 0) * 75px), 0)',
        }}
      >
        <div
          className="absolute inset-0 hero-blueprint-grid"
          style={{
            maskImage: 'radial-gradient(ellipse 88% 72% at 50% 35%, black 30%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 88% 72% at 50% 35%, black 30%, transparent 100%)',
          }}
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(#06b6d4_1.2px,transparent_1.2px)] [background-size:28px_28px] opacity-[0.18] dark:opacity-[0.22]"
          style={{
            maskImage: 'radial-gradient(ellipse 78% 64% at 50% 35%, black 25%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 78% 64% at 50% 35%, black 25%, transparent 100%)',
          }}
        />
      </div>

      {/* 3. Precision Concentric Rings & Diagonal Light Beam SVG (Scroll rotation + scale) */}
      <div
        className="absolute left-1/2 top-0 w-[1100px] h-[720px] will-change-transform"
        style={{
          transform:
            'translate3d(-50%, calc(var(--scroll-p, 0) * 95px), 0) rotate(calc(var(--scroll-p, 0) * 45deg)) scale(calc(1 + var(--scroll-p, 0) * 0.12))',
          opacity: 'calc(1 - var(--scroll-p, 0) * 0.45)',
        }}
      >
        <svg
          className="w-full h-full text-[#06b6d4] opacity-[0.42] dark:opacity-[0.48]"
          viewBox="0 0 1100 720"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="heroRingFade" cx="50%" cy="38%" r="50%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.85" />
              <stop offset="70%" stopColor="currentColor" stopOpacity="0.3" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="heroBeam" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
              <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#0219ac" stopOpacity="0" />
            </linearGradient>
          </defs>

          <polygon points="180,0 380,0 860,720 620,720" fill="url(#heroBeam)" />

          <circle cx="550" cy="270" r="210" stroke="url(#heroRingFade)" strokeWidth="1.25" strokeDasharray="5 6" />
          <circle cx="550" cy="270" r="330" stroke="url(#heroRingFade)" strokeWidth="1.25" />
          <circle cx="550" cy="270" r="460" stroke="url(#heroRingFade)" strokeWidth="1.25" strokeDasharray="2 8" />

          <line x1="90" y1="270" x2="1010" y2="270" stroke="url(#heroRingFade)" strokeWidth="0.9" />
          <line x1="550" y1="10" x2="550" y2="540" stroke="url(#heroRingFade)" strokeWidth="0.9" />

          <circle cx="316" cy="135" r="4" fill="#06b6d4" fillOpacity="0.85" />
          <circle cx="784" cy="405" r="4" fill="#22d3ee" fillOpacity="0.85" />
          <circle cx="880" cy="270" r="3" fill="#06b6d4" fillOpacity="0.7" />
          <circle cx="220" cy="270" r="3" fill="#06b6d4" fillOpacity="0.7" />
        </svg>
      </div>

      {/* 4. Subtle Scroll-Reactive Edge Tracer Lines */}
      <div
        className="hidden md:block absolute left-6 top-28 w-px h-36 bg-gradient-to-b from-transparent via-[#06b6d4]/50 to-transparent will-change-transform"
        style={{
          transform: 'translate3d(0, calc(var(--scroll-p, 0) * 180px), 0)',
        }}
      />
      <div
        className="hidden md:block absolute right-6 top-36 w-px h-36 bg-gradient-to-b from-transparent via-[#06b6d4]/50 to-transparent will-change-transform"
        style={{
          transform: 'translate3d(0, calc(var(--scroll-p, 0) * 150px), 0)',
        }}
      />
    </div>
  );
}
