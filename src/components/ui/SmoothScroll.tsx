'use client';

import { ReactLenis } from 'lenis/react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * PRODUCTION-LEVEL SMOOTH SCROLL COMPONENT
 * Synchronizes Lenis with GSAP's ticker for 60FPS precision.
 */
export function SmoothScroll() {
  const lenisRef = useRef<any>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Sync Lenis with GSAP Ticker for maximum performance and 60fps
    const update = (time: number, deltaTime: number, frame: number) => {
      // time is in seconds from GSAP, Lenis expects milliseconds
      lenisRef.current?.lenis?.raf(time * 1000);
    };

    // Ensure GSAP ticker runs Lenis update before ScrollTrigger calculations
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0); // Prevent GSAP from messing with the frame timing for ScrollTrigger

    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 1.1,
        touchMultiplier: 1.5,
      }}
    />
  );
}
