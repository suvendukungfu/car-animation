'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { carData } from '@/data/carData';

interface ZondaExperienceProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export function ZondaExperience({ containerRef }: ZondaExperienceProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const designRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const scannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      // 1. MASTER TIMELINE FOR ENTIRE HUD JOURNEY
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2, // Smoother scrub for HUD to feel high-end
        }
      });

      // SECTION 1: HERO -> DESIGN
      // Exit Hero
      masterTl.to(heroRef.current, { 
        opacity: 0, 
        y: -100, 
        filter: 'blur(15px)', 
        scale: 0.95,
        duration: 1 
      }, 0.25);

      // Enter Design
      masterTl.fromTo(designRef.current, 
        { opacity: 0, x: -50, filter: 'blur(10px)' }, 
        { opacity: 1, x: 0, filter: 'blur(0px)', duration: 1 }, 
        1
      );

      // Exit Design
      masterTl.to(designRef.current, { 
        opacity: 0, 
        x: 50, 
        filter: 'blur(15px)', 
        duration: 1 
      }, 2);

      // Enter Engine
      masterTl.fromTo(engineRef.current, 
        { opacity: 0, y: 50, filter: 'blur(10px)' }, 
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1 }, 
        2.5
      );

      // 2. PARALLAX CAR SCANNER EFFECT (Cinematic touch)
      gsap.to(scannerRef.current, {
        top: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true
        }
      });

      // 3. PROGRESS BAR
      gsap.to(progressLineRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true
        }
      });

    }, containerRef);

    return () => context.revert();
  }, [containerRef]);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 font-body overflow-hidden">
      {/* Cinematic Scanner Line */}
      <div 
        ref={scannerRef}
        className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent z-40"
      />

      {/* 1. HERO PHASE (0% - 33%) */}
      <div 
        ref={heroRef}
        className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center"
      >
        <div className="overflow-hidden mb-4">
           <span className="text-[#D4AF37] text-[10px] lg:text-xs tracking-[0.8em] uppercase block opacity-60">
             The Essence of Italian Sport
           </span>
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-[7vw] font-heading font-black uppercase tracking-tighter mb-8 leading-none">
          {carData.hero.title}
        </h1>
        <div className="flex items-center gap-12 border-t border-white/10 pt-8 mt-4">
            <div className="flex flex-col gap-1 items-start">
               <span className="text-white/40 text-[9px] tracking-widest uppercase italic">Starting At</span>
               <span className="text-white text-sm lg:text-base font-bold tracking-widest">{carData.hero.price}</span>
            </div>
            <button className="pointer-events-auto px-10 py-3 bg-[#D4AF37] text-black font-black text-xs tracking-widest uppercase hover:tracking-[0.8em] transition-all duration-500">
               INQUIRE
            </button>
        </div>
      </div>

      {/* 2. DESIGN PHASE (33% - 66%) */}
      <div 
        ref={designRef}
        className="absolute inset-0 flex flex-col justify-center items-start p-8 lg:p-24 max-w-3xl opacity-0"
      >
        <div className="border-l border-[#D4AF37]/40 pl-8">
           <span className="text-[#D4AF37] text-[10px] tracking-[0.5em] uppercase mb-4 block opacity-50 font-bold">Concept / Vision</span>
           <h2 className="text-3xl lg:text-7xl font-heading font-black uppercase mb-6 tracking-tight leading-none">
             {carData.design.title}
           </h2>
           <p className="text-white/50 text-sm lg:text-lg leading-relaxed tracking-wider font-light max-w-xl">
             {carData.design.description}
           </p>
        </div>
      </div>

      {/* 3. ENGINE PHASE (66% - 100%) */}
      <div 
        ref={engineRef}
        className="absolute inset-0 flex items-center justify-end p-8 lg:p-24 opacity-0"
      >
        <div className="relative group">
           <div className="absolute -inset-4 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
           <div className="relative p-10 lg:p-16 border border-white/5 backdrop-blur-xl bg-black/20 text-right">
              <span className="text-[#D4AF37] text-[10px] tracking-[0.6em] uppercase mb-6 block font-bold">Mechanical / Heart</span>
              <h2 className="text-3xl lg:text-6xl font-heading font-black uppercase mb-12 tracking-tight leading-none">
                V10 Power House
              </h2>
              <div className="space-y-10">
                 {carData.engine.specs.map((spec, i) => (
                   <div key={i} className="flex flex-col items-end border-b border-white/5 pb-4">
                      <span className="text-white/30 text-[9px] tracking-widest uppercase mb-1 font-bold">{spec.label}</span>
                      <span className="text-white text-xl lg:text-3xl font-heading font-black tracking-wide">{spec.value}</span>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </div>

      {/* STATIC HUD METADATA (Premium Framing) */}
      <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-between p-8 lg:p-12 pointer-events-none mix-blend-difference">
         <div className="w-full flex justify-between items-start opacity-20">
            <div className="flex flex-col gap-1">
               <span className="text-[10px] tracking-[0.4em] uppercase text-white font-bold">System Status: Active</span>
               <span className="text-[10px] tracking-[0.4em] uppercase text-white">45.46° N / 9.19° E</span>
            </div>
            <div className="text-right flex flex-col gap-1">
               <span className="text-[10px] tracking-[0.4em] uppercase text-white">Spec v.2026.01</span>
               <span className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] font-bold">PAGANI_SYNC_ON</span>
            </div>
         </div>
         
         {/* Adaptive Footer HUD */}
         <div className="w-full">
            <div className="flex justify-between items-end mb-4 px-2 opacity-30">
               <span className="text-[9px] tracking-[.3em] uppercase">Scroll to Advance</span>
               <span className="text-[9px] tracking-[.3em] uppercase">Sequence Progress</span>
            </div>
            <div className="w-full h-[1px] bg-white/5 relative">
               <div 
                  ref={progressLineRef}
                  className="absolute top-0 left-0 h-full w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-[#D4AF37]/40"
                  style={{ transformOrigin: 'left', scaleX: 0 }}
               />
            </div>
         </div>
      </div>
    </div>
  );
}
