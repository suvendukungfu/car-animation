'use client';

import { ReactLenis } from 'lenis/react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * PRODUCTION-LEVEL SMOOTH SCROLL
 * Tuned for image sequence animation — slower lerp prevents frame skipping.
 */
export function SmoothScroll() {
  const lenisRef = useRef<any>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const update = (time: number) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        lerp: 0.08,          // Slower = smoother frame transitions
        duration: 1.6,       // Longer coast for cinematic feel
        smoothWheel: true,
        wheelMultiplier: 0.8, // Slower scroll = more frames visible per scroll
        touchMultiplier: 1.2,
      }}
    />
  );
}
