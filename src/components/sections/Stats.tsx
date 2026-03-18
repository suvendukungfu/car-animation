'use client';

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';
import { STATS_DATA } from '@/lib/constants';
import { ValueCounter } from '@/components/ui/ValueCounter';
import { Magnetic } from '@/components/ui/Magnetic';

/**
 * PRODUCTION-LEVEL STATS COMPONENT
 * Technical layout with staggered 3D reveals and refined high-end typography.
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
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(
        items,
        {
          opacity: 0,
          y: 40,
          rotateX: -30,
          filter: 'blur(10px)',
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          filter: 'blur(0px)',
          scale: 1,
          duration: 1.5,
          stagger: 0.1, 
          ease: "expo.out",
          force3D: true, 
        }
      );

      // Deep flare parallax
      gsap.to('.stats-flare', {
        y: -100,
        opacity: 0.1,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      });
    }, containerRef);

    return () => context.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      id="performance"
      className={cn(
        "relative py-32 lg:py-60 bg-obsidian border-t border-white/[0.03] px-6 lg:px-12 overflow-hidden",
        className
      )}
    >
      {/* Background Depth */}
      <div className="stats-flare absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl aspect-square bg-[radial-gradient(circle_at_center,_#D4AF37_0%,_transparent_70%)] opacity-[0.05] blur-[180px] pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />

      <div className="max-w-screen-2xl mx-auto relative z-10">
        <div className="flex flex-col mb-24 lg:mb-32">
           <span className="text-gold font-heading text-[10px] tracking-[0.8em] uppercase mb-4 opacity-70">
              Technical // Statistics
           </span>
           <h2 className="text-white font-heading font-black text-3xl lg:text-7xl tracking-tighter uppercase leading-[0.9]">
              Engineering <span className="text-gold">Apex</span> <br /> High Fidelity.
           </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-1px bg-white/[0.03] border border-white/[0.05]">
          {STATS_DATA.map((stat, idx) => (
            <div 
              key={stat.id}
              ref={(el) => { itemsRef.current[idx] = el; }}
              className="bg-obsidian flex flex-col items-start gap-8 p-12 lg:p-16 group transition-all duration-700 relative overflow-hidden"
            >
              {/* Corner Accents */}
              <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none border-t border-r border-gold/10 group-hover:border-gold/30 transition-colors duration-700" />
              
              <span className="text-zinc-600 font-body text-[9px] tracking-[0.6em] uppercase font-bold group-hover:text-white transition-colors">
                {stat.label}
              </span>
              
              <div className="flex flex-col gap-2">
                 <span className="text-5xl lg:text-7xl font-heading font-black text-white group-hover:text-gold transition-all duration-700 leading-none">
                   <ValueCounter value={stat.value} />
                 </span>
                 <div className="w-12 h-[2px] bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
              </div>

              {/* Functional Hover Text */}
              <p className="text-zinc-700 font-body text-[9px] tracking-widest uppercase opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 delay-100">
                 Native_Telemetry Verified // 100%
              </p>

              {/* Dynamic Glow Layer */}
              <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 blur-3xl transition-opacity duration-1000" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
