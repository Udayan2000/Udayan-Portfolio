import React from 'react';
import { PERSONAL_INFO } from '@/data/portfolio-data';
import {
  ArrowRightIcon,
  FileTextIcon,
  CheckCircleIcon,
} from '@/components/ui/icons';
import { Button } from '@/components/ui/button';
import { HeroStats } from '@/components/hero-stats';
import { HeroScrollBackground } from '@/components/hero-scroll-background';

export function HeroSection() {
  return (
    <section className="relative isolate pt-28 sm:pt-32 lg:pt-36 pb-14 sm:pb-20 lg:pb-24 overflow-hidden">
      <HeroScrollBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Centered Editorial Header */}
        <div className="max-w-3xl mx-auto text-center space-y-6">

          {/* Availability Pill */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[4px] text-xs font-semibold bg-white/85 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{PERSONAL_INFO.availability}</span>
            </div>
          </div>

          {/* Headline & Subtitle */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-black tracking-[-0.03em] leading-[1.05] text-zinc-900 dark:text-zinc-50">
              <span className="text-gradient-cyan">
                Full-Stack Web Developer
              </span>
            </h1>
            <p className="text-base sm:text-lg lg:text-[1.25rem] font-semibold tracking-[-0.01em] text-zinc-700 dark:text-zinc-300 leading-snug">
              High-Performance Websites &amp; Web Applications
              <span className="text-[#06b6d4] mx-2.5 font-normal">|</span>
              <span className="text-zinc-900 dark:text-zinc-100">Production-Ready Code</span>
            </p>
          </div>

          {/* Bio Copy */}
          <p className="text-[15px] sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-normal leading-[1.75]">
            Hi, I&apos;m{' '}
            <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">
              {PERSONAL_INFO.name}
            </strong>
            . I build high-converting business websites, custom WordPress platforms, and full-stack web applications
            that drive real results. From scalable cloud architectures to seamless e-commerce and client portals, I
            deliver clean, reliable solutions from concept to launch with zero vendor lock-in.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-1">
            <Button href="#contact" variant="primary" className="px-7">
              <span>Hire for a Project</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Button>

            <Button href="/profile" variant="outline" className="px-6 bg-white/70 dark:bg-zinc-900/70">
              <FileTextIcon className="w-4 h-4 text-[#06b6d4]" />
              <span>View Full Profile &amp; CV</span>
            </Button>
          </div>

          {/* Executive Assurances */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-1 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircleIcon className="w-3.5 h-3.5 text-[#06b6d4]" />
              <span>Direct Senior Collaboration</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircleIcon className="w-3.5 h-3.5 text-[#06b6d4]" />
              <span>Response Within 24 Hours</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircleIcon className="w-3.5 h-3.5 text-[#06b6d4]" />
              <span>30-Day Launch Warranty</span>
            </span>
          </div>
        </div>

        {/* Track Record KPI Strip */}
        <div className="mt-12 sm:mt-16">
          <HeroStats />
        </div>
      </div>
    </section>
  );
}