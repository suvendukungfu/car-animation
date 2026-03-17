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
    
    const context = gsap.context(() => {
      // 1. Entrance Timeline (Awwwards-style Snap)
      const tl = gsap.timeline();

      tl.fromTo(
        chars,
        {
          opacity: 0,
          y: 80,
          filter: 'blur(20px)',
          rotationX: 30,
        },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          rotationX: 0,
          duration: 2.4,
          stagger: 0.08, 
          transformOrigin: "50% 50% -100px", 
          force3D: true, 
          ease: "expo.out" // More aggressive snap for premium feel
        }
      )
      .fromTo(
        scrollPromptRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 1.5, pointerEvents: 'auto', ease: "power2.out" },
        "-=1.2"
      );

      // 2. Parallax Exit Timeline (Scroll-linked depth)
      gsap.to([headlineRef.current, scrollPromptRef.current], {
        y: -150,
        opacity: 0,
        filter: 'blur(10px)',
        scale: 0.95,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        }
      });
      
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

      <h1 
        ref={headlineRef}
        className="relative z-10 flex flex-wrap justify-center gap-x-[0.3em] lg:gap-x-[0.5em] text-4xl sm:text-5xl md:text-7xl lg:text-[7.5vw] font-heading font-black tracking-tighter lg:tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-white/90 to-gold-light uppercase text-center perspective-1000 will-change-transform"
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
      <div className="mt-6 lg:mt-12 w-24 h-[1px] bg-gradient-to-r from-transparent via-gold-muted/50 to-transparent opacity-50" />

      <p 
        ref={scrollPromptRef}
        className="mt-12 lg:mt-16 text-gold/60 font-body text-[10px] lg:text-xs tracking-[0.8em] lg:tracking-[1em] uppercase select-none opacity-0 will-change-transform"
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
