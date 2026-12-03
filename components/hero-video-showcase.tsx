'use client';

import React, { useRef, useState, useEffect } from 'react';
import {
  PlayIcon,
  PauseIcon,
  Volume2Icon,
  VolumeXIcon,
  GlobeIcon,
  MessageSquareIcon,
  CheckCircleIcon,
} from '@/components/ui/icons';

export function HeroVideoShowcase() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const askAboutDemo = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('open-ai-chat', {
          detail: {
            message: 'Can you tell me about the architecture and workflows shown in the showcase?',
          },
        })
      );
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const startPlay = () => {
      video.play().then(() => setIsPlaying(true)).catch(() => {
        video.muted = true;
        setIsMuted(true);
        video.play().catch(() => {});
      });
    };
    startPlay();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!video) return;
          if (entry.isIntersecting) {
            video.play().then(() => setIsPlaying(true)).catch(() => {});
          } else {
            video.pause();
            setIsPlaying(false);
          }
        });
      },
      { threshold: 0.25 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative mx-auto w-full max-w-xl lg:max-w-none">
      {/* Subtle Studio Backlight */}
      <div className="absolute -inset-2 -z-10 rounded-[10px] bg-gradient-to-tr from-[#06b6d4]/20 via-[#0219ac]/10 to-transparent blur-2xl opacity-75" />

      {/* Clean Studio Showcase Frame */}
      <div className="relative rounded-[6px] border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#11141a] overflow-hidden">

        {/* Minimalist Top Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-50/90 dark:bg-zinc-900/90 border-b border-zinc-200/80 dark:border-zinc-800/80 select-none">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#06b6d4]" />
          </div>

          <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-[4px] bg-white dark:bg-zinc-950/70 text-[11px] font-mono text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800">
            <GlobeIcon className="w-3 h-3 text-[#06b6d4] shrink-0" />
            <span className="truncate max-w-[160px] sm:max-w-xs">udayan.dev/showcase</span>
          </div>

          <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-600 dark:text-zinc-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="hidden sm:inline">Live Demo</span>
          </div>
        </div>

        {/* 16:9 Video Canvas */}
        <div className="relative aspect-video w-full bg-zinc-950 overflow-hidden group">
          <video
            ref={videoRef}
            src="/gemini_generated_video_de876149.mp4"
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="metadata"
            onLoadedData={() => setIsLoaded(true)}
            className={`w-full h-full object-cover transition-opacity duration-500 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            aria-label="Udayan Ghosh Full-Stack Web Engineering Showcase Video"
          />

          {/* Loading State */}
          {!isLoaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950 text-zinc-400 gap-2.5">
              <span className="w-6 h-6 border-2 border-[#06b6d4] border-t-transparent rounded-full animate-spin" />
              <span className="text-[11px] font-mono tracking-wider text-zinc-500">
                LOADING SHOWCASE...
              </span>
            </div>
          )}

          {/* Subtle Bottom Scrim for Clean Legibility */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />

          {/* Stack Pills (Bottom-Left) */}
          <div className="absolute bottom-3 left-3.5 flex flex-wrap items-center gap-1.5 pointer-events-none z-10">
            <span className="px-2 py-0.5 rounded-[4px] bg-zinc-950/75 backdrop-blur-md text-[10px] font-medium text-zinc-100 border border-white/15">
              Next.js 16
            </span>
            <span className="px-2 py-0.5 rounded-[4px] bg-zinc-950/75 backdrop-blur-md text-[10px] font-medium text-zinc-100 border border-white/15">
              React 19
            </span>
            <span className="px-2 py-0.5 rounded-[4px] bg-zinc-950/75 backdrop-blur-md text-[10px] font-medium text-[#22d3ee] border border-[#06b6d4]/35">
              TypeScript
            </span>
          </div>

          {/* Media Controls (Bottom-Right) */}
          <div className="absolute bottom-3 right-3.5 flex items-center gap-1.5 z-10">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
              className="w-8 h-8 rounded-[4px] bg-zinc-950/75 hover:bg-zinc-950 backdrop-blur-md text-white border border-white/15 flex items-center justify-center transition-colors focus:outline-none focus:ring-1 focus:ring-[#06b6d4] cursor-pointer"
            >
              {isPlaying ? (
                <PauseIcon className="w-3.5 h-3.5" />
              ) : (
                <PlayIcon className="w-3.5 h-3.5 text-[#06b6d4]" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              className="w-8 h-8 rounded-[4px] bg-zinc-950/75 hover:bg-zinc-950 backdrop-blur-md text-white border border-white/15 flex items-center justify-center transition-colors focus:outline-none focus:ring-1 focus:ring-[#06b6d4] cursor-pointer"
            >
              {isMuted ? (
                <VolumeXIcon className="w-3.5 h-3.5 text-zinc-300" />
              ) : (
                <Volume2Icon className="w-3.5 h-3.5 text-[#06b6d4]" />
              )}
            </button>
          </div>
        </div>

        {/* Clean Action Caption Strip */}
        <div className="px-4 py-2.5 bg-zinc-50 dark:bg-zinc-900/90 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between gap-3 text-xs">
          <span className="font-medium text-zinc-600 dark:text-zinc-300 truncate">
            Full-Stack Architecture Showcase
          </span>

          <button
            type="button"
            onClick={askAboutDemo}
            className="inline-flex items-center gap-1.5 font-semibold text-[#0891b2] dark:text-[#22d3ee] hover:text-[#06b6d4] transition-colors cursor-pointer shrink-0"
          >
            <MessageSquareIcon className="w-3.5 h-3.5 text-[#06b6d4]" />
            <span>Ask About This Demo →</span>
          </button>
        </div>

      </div>

      {/* Grounded Ownership Guarantee */}
      <div className="mt-3 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 px-1">
        <div className="flex items-center gap-1.5">
          <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            100% Custom Code Ownership
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#0891b2] dark:text-[#22d3ee] font-medium">
          Zero Vendor Lock-In
        </span>
      </div>
    </div>
  );
}
