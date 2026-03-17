'use client';

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { cn } from '@/lib/utils';
import { ANIMATION_CONFIG } from '@/lib/constants';

/**
 * PRODUCTION-LEVEL HERO SECTION
 * Clean-reveals with GSAP staggered effects and 60fps performance optimizations.
 */
export function Hero({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const scrollPromptRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    if (!headlineRef.current) return;

    const chars = headlineRef.current.querySelectorAll('.char');
    
    // Optimized Timeline for Hero Entrance
    const context = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: ANIMATION_CONFIG.ease } });

      tl.fromTo(
        chars,
        {
          opacity: 0,
          y: 60,
          filter: 'blur(15px)',
          rotationX: 20,
        },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          rotationX: 0,
          duration: 2.5,
          stagger: 0.08, // Enhanced stagger tight timing
          transformOrigin: "50% 50% -100px", // More 3D feel
          force3D: true, // Hardware acceleration
          ease: "expo.out" // More aggressive ease for premium feel
        }
      )
      .fromTo(
        scrollPromptRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.5, pointerEvents: 'auto' },
        "-=1.5"
      );
    }, containerRef);

    return () => context.revert();
  }, []);

  const headlineText = "WELCOME ITZ FIZZ";

  return (
    <section 
      ref={containerRef}
      className={cn(
        "relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden bg-background px-6 pt-12 pb-24 lg:pt-0 lg:pb-0",
        className
      )}
    >
      {/* Dynamic Background Visuals */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold-muted/5 via-[#1a1a1a] to-[#1a1a1a] pointer-events-none opacity-40 lg:opacity-70" />

      {/* Hero Headline */}
      <h1 
        ref={headlineRef}
        className="relative z-10 flex flex-wrap justify-center gap-x-[0.3em] lg:gap-x-[0.5em] text-4xl sm:text-5xl md:text-7xl lg:text-[7.5vw] font-heading font-black tracking-tight lg:tracking-ultra-wide text-transparent bg-clip-text bg-gradient-to-b from-white to-gold-light uppercase text-center perspective-1000"
      >
        {headlineText.split(' ').map((word, wordIdx) => (
          <span key={wordIdx} className="inline-block whitespace-nowrap overflow-hidden py-2 px-1">
            {word.split('').map((char, charIdx) => (
              <span key={charIdx} className="char inline-block will-change-transform">
                {char}
              </span>
            ))}
          </span>
        ))}
      </h1>

      {/* Decorative Line */}
      <div className="mt-6 lg:mt-12 w-24 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-50" />

      <p 
        ref={scrollPromptRef}
        className="mt-12 lg:mt-16 text-gold/60 font-body text-[10px] lg:text-xs tracking-[0.6em] uppercase animate-pulse select-none opacity-0"
      >
        Scroll to explore experience
      </p>

      {/* Modern Perspective Styles for the 3D staggered effect */}
      <style jsx global>{`
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </section>
  );
}
