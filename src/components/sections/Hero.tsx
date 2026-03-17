'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { cn } from '@/lib/utils';

interface HeroProps {
  className?: string;
}

export function Hero({ className }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!headlineRef.current) return;

    const chars = headlineRef.current.querySelectorAll('.char');
    
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    tl.fromTo(
      chars,
      {
        opacity: 0,
        y: 40,
        filter: 'blur(10px)',
      },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 2.3,
        stagger: 0.1,
      }
    );
  }, []);

  const headlineText = "WELCOME ITZ FIZZ";

  return (
    <section 
      ref={containerRef}
      className={cn(
        "relative h-screen flex flex-col items-center justify-center overflow-hidden bg-background",
        className
      )}
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-900 via-background to-background opacity-50" />

      <h1 
        ref={headlineRef}
        className="relative z-10 flex flex-wrap justify-center gap-x-[0.5em] text-4xl md:text-6xl lg:text-8xl font-heading font-black tracking-ultra-wide text-white uppercase"
      >
        {headlineText.split(' ').map((word, wordIdx) => (
          <span key={wordIdx} className="inline-block whitespace-nowrap">
            {word.split('').map((char, charIdx) => (
              <span key={charIdx} className="char inline-block">
                {char}
              </span>
            ))}
          </span>
        ))}
      </h1>

      <p className="mt-8 text-accent-muted font-body text-sm md:text-base tracking-widest uppercase animate-pulse">
        Scroll to explore
      </p>
    </section>
  );
}
