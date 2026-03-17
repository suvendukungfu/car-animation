'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';

export function ScrollScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!containerRef.current || !carRef.current) return;

    const car = carRef.current;
    
    // Create the scroll-driven animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1.5, // Smooth scrubbing
        pin: true, // Pin the container while scrolling through this section
        anticipatePin: 1,
      }
    });

    tl.to(car, {
      x: "-50vw", // Move from right to centerish
      scale: 1.2,
      rotation: 5,
      ease: "none",
    })
    .to(car, {
        x: "50vw", // Move out to left
        scale: 0.8,
        rotation: -5,
        ease: "none",
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div ref={triggerRef} className="relative h-[200vh] bg-background overflow-hidden border-t border-white/5">
      <div 
        ref={containerRef}
        className="sticky top-0 h-screen w-full flex items-center justify-center pointer-events-none"
      >
        {/* Background Visuals */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
            <span className="text-[20vw] font-heading font-black tracking-tighter text-white select-none whitespace-nowrap">
                F U T U R E    I S    H E R E
            </span>
        </div>

        <div 
          ref={carRef}
          className="relative w-[80vw] max-w-[1200px] aspect-[16/9] will-change-transform"
        >
          <Image
            src="/images/car.png"
            alt="Futuristic Car"
            fill
            className="object-contain drop-shadow-[0_0_50px_rgba(255,255,255,0.1)]"
            priority
          />
        </div>

        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 text-center">
            <p className="text-zinc-500 font-body text-xs tracking-[0.5em] uppercase">
                Precision Engineering
            </p>
        </div>
      </div>
    </div>
  );
}
