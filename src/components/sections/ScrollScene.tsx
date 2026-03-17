'use client';

import { useLayoutEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';
import { ANIMATION_CONFIG } from '@/lib/constants';

/**
 * PRODUCTION-LEVEL SCROLL SCENE
 * Optimized for 60FPS using MatchMedia for mobile/desktop responsiveness.
 */
export function ScrollScene() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!triggerRef.current || !carRef.current) return;

    // Use MatchMedia for perfect mobile/desktop separation
    const mm = gsap.matchMedia();

    mm.add({
      isDesktop: "(min-width: 1024px)",
      isMobile: "(max-width: 1023px)",
    }, (context) => {
      const { isDesktop } = context.conditions as any;
      const car = carRef.current;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: isDesktop ? "top top" : "top 20%",
          end: isDesktop ? "bottom top" : "bottom 20%",
          scrub: ANIMATION_CONFIG.scrub,
          pin: isDesktop, // Only pin on desktop for smoother mobile scrolling
          anticipatePin: 1,
          invalidateOnRefresh: true,
        }
      });

      // Optimized transform animation sequence
      tl.to(car, {
        x: isDesktop ? "-40vw" : "-30vw", 
        scale: isDesktop ? 1.25 : 1.1,
        rotation: 3,
        z: 100, // Force 3D
        ease: "power1.inOut",
        duration: 1,
      })
      .to(car, {
        x: isDesktop ? "40vw" : "30vw", 
        scale: isDesktop ? 0.75 : 0.85,
        rotation: -3,
        z: -100, // Force 3D
        ease: "power2.inOut",
        duration: 2,
      });

      return () => {
        tl.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div 
      ref={triggerRef} 
      className="relative h-[150vh] lg:h-[250vh] bg-background overflow-hidden border-t border-white/5"
    >
      <div 
        ref={containerRef}
        className="sticky top-0 h-screen w-full flex items-center justify-center pointer-events-none"
      >
        {/* Background Visuals - Optimized for 60fps with pure transform */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 lg:opacity-10 pointer-events-none select-none">
            <h2 className="text-[25vw] lg:text-[20vw] font-heading font-black tracking-tighter text-white whitespace-nowrap will-change-transform">
                FUTURISTIC
            </h2>
        </div>

        <div 
          ref={carRef}
          className="relative w-[85vw] lg:w-[70vw] max-w-[1400px] aspect-[16/9] will-change-transform transform-gpu overscroll-none"
        >
          <Image
            src="/images/car.png"
            alt="Futuristic Car"
            fill
            className="object-contain drop-shadow-[0_0_80px_rgba(255,255,255,0.08)]"
            priority
            sizes="(max-width: 1024px) 100vw, 70vw"
          />
        </div>

        <div className="absolute bottom-12 lg:bottom-20 left-1/2 -translate-x-1/2 z-20 text-center px-4 w-full">
            <p className="text-zinc-600 font-body text-[10px] lg:text-xs tracking-[0.5em] lg:tracking-[1em] uppercase">
                ENGINEERED FOR PERFORMANCE
            </p>
        </div>
      </div>
    </div>
  );
}
