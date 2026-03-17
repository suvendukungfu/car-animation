'use client';

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';
import { ANIMATION_CONFIG, STATS_DATA } from '@/lib/constants';

/**
 * PRODUCTION-LEVEL STATS COMPONENT
 * Responsive grid with ScrollTrigger reveal logic for optimal performance.
 */
export function Stats({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const items = itemsRef.current;
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          end: "bottom center",
          toggleActions: "play none none reverse",
          once: true, // Only play once for better performance
        },
        defaults: { ease: "power3.out" }
      });

      tl.fromTo(
        items,
        {
          opacity: 0,
          y: 60,
          scale: 0.9,
          filter: 'blur(10px)',
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 1.8,
          stagger: 0.15, // Sequential grid reveal delay
          force3D: true, // GPU Acceleration
          ease: "back.out(1.4)" // Snappier premium easing
        }
      );

      // Background flare parallax
      if (containerRef.current) {
        const flares = containerRef.current.querySelectorAll('.bg-flare');
        if (flares.length) {
          gsap.to(flares, {
            y: -150,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            }
          });
        }
      }
    }, containerRef);

    return () => context.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className={cn(
        "relative py-24 md:py-48 bg-[#1a1a1a] border-t border-white/5 px-6 lg:px-12",
        className
      )}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 text-center items-center">
          {STATS_DATA.map((stat, idx) => (
            <div 
              key={stat.id}
              ref={(el) => { itemsRef.current[idx] = el; }}
              className="flex flex-col gap-4 group cursor-default p-4 hover:bg-white/[0.02] rounded-2xl transition-all duration-500 will-change-transform"
            >
              <span className="text-6xl md:text-7xl lg:text-8xl font-heading font-black text-transparent bg-clip-text bg-gradient-to-br from-gold-light to-gold-muted tracking-tighter group-hover:text-gold-light transition-colors">
                {stat.value}
              </span>
              <span className="text-zinc-500 font-body text-[10px] md:text-xs tracking-[0.4em] uppercase group-hover:text-gold-muted transition-colors">
                {stat.label}
              </span>
              
              {/* Highlight Underline for aesthetics */}
              <div className="mx-auto w-0 group-hover:w-16 h-[2px] bg-gold-muted transition-all duration-500 ease-out mt-4" />
            </div>
          ))}
        </div>
      </div>

      {/* Modern Background Accents for depth */}
      <div className="bg-flare absolute top-0 right-0 w-[500px] h-full bg-[#aa8623]/[0.03] blur-[120px] pointer-events-none rounded-full will-change-transform" />
      <div className="bg-flare absolute bottom-0 left-0 w-[600px] h-[300px] bg-[#d4af37]/[0.02] blur-[150px] pointer-events-none rounded-full will-change-transform" />
    </section>
  );
}
