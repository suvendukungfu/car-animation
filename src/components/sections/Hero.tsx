'use client';

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';
import { STATS_DATA } from '@/lib/constants';
import { ValueCounter } from '@/components/ui/ValueCounter';
import { Magnetic } from '@/components/ui/Magnetic';

gsap.registerPlugin(ScrollTrigger);

/**
 * PRODUCTION-LEVEL HERO SECTION
 * Ultra-premium reveals with staggered 3D typography and cinematic depth.
 */
export function Hero({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const scrollPromptRef = useRef<HTMLParagraphElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!headlineRef.current) return;

    const chars = headlineRef.current.querySelectorAll('.char');
    
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 2;
      const yPos = (clientY / window.innerHeight - 0.5) * 2;

      gsap.to(chars, {
        rotateY: xPos * 20,
        rotateX: -yPos * 20,
        x: xPos * 10,
        y: yPos * 10,
        duration: 1.2,
        ease: "power2.out",
        stagger: 0.01,
      });

      gsap.to('.tech-grid', {
         x: xPos * -20,
         y: yPos * -20,
         duration: 1.5,
         ease: "power3.out"
      });

      gsap.to('.hero-glow', {
         x: xPos * 40,
         y: yPos * 40,
         duration: 2,
         ease: "power2.out"
      });
    };

    const context = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.5 });

      // 1. Initial State
      gsap.set('.phase-indicator', { letterSpacing: '2em', opacity: 0 });

      tl.fromTo(
        '.phase-indicator',
        { opacity: 0, y: 15, filter: 'blur(10px)' },
        { 
          opacity: 1, 
          y: 0, 
          filter: 'blur(0px)', 
          letterSpacing: '0.8em',
          duration: 1.8, 
          ease: "luxury" 
        }
      )
      .fromTo(
        chars,
        {
          opacity: 0,
          y: 80,
          rotateX: -100,
          filter: 'blur(12px)',
          scale: 0.8,
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          filter: 'blur(0px)',
          scale: 1,
          duration: 1.4,
          stagger: {
            each: 0.03,
            from: "center"
          },
          ease: "expo.out",
          onStart: () => {
            chars.forEach((char, i) => {
              const originalText = char.textContent;
              const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
              gsap.to(char, {
                duration: 0.8,
                delay: i * 0.01,
                onUpdate: function() {
                  if (this.progress() < 0.7) {
                    char.textContent = letters.charAt(Math.floor(Math.random() * letters.length));
                  } else {
                    char.textContent = originalText;
                  }
                }
              });
            });
          }
        },
        "-=1.2"
      )
      .fromTo(
        statsRef.current ? statsRef.current.children : [],
        { opacity: 0, y: 40, filter: 'blur(8px)' },
        { 
          opacity: 1, 
          y: 0, 
          filter: 'blur(0px)', 
          duration: 1.2, 
          stagger: 0.15, 
          ease: "power4.out" 
        },
        "-=0.8"
      )
      .fromTo(
        scrollPromptRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
        "-=0.5"
      );

      window.addEventListener('mousemove', handleMouseMove);

      // Scroll Exit
      gsap.to(containerRef.current, {
        opacity: 0,
        scale: 0.95,
        filter: 'blur(20px)',
        scrollTrigger: {
          trigger: containerRef.current,
          start: "center top",
          end: "bottom top",
          scrub: true,
        }
      });
      
    }, containerRef);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      context.revert();
    };
  }, []);

  const headlineText = "WELCOME ITZ FIZZ";

  return (
    <section 
      ref={containerRef}
      className={cn(
        "relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden bg-obsidian px-6",
        className
      )}
    >
      {/* Background depth layers */}
      <div className="tech-grid absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="hero-glow absolute inset-0 bg-[radial-gradient(circle_at_center,_#D4AF37_0%,_transparent_65%)] pointer-events-none opacity-10 blur-[150px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-obsidian/50 to-obsidian pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center max-w-screen-2xl w-full">
        <span className="phase-indicator text-gold font-heading text-[11px] font-bold tracking-[1.5em] uppercase opacity-0 mb-8 flex items-center gap-4">
          <span className="w-8 h-px bg-gold/30" />
          SYSTEM_INIT // PHASE_01
          <span className="w-8 h-px bg-gold/30" />
        </span>

        <h1 
          ref={headlineRef}
          className="relative flex flex-wrap justify-center gap-x-[0.5em] lg:gap-x-[0.8em] text-5xl md:text-7xl lg:text-[9vw] font-heading font-black tracking-widest uppercase text-center perspective-1000 select-none pb-4"
        >
          {headlineText.split(' ').map((word, wordIdx) => (
            <span key={wordIdx} className="inline-block whitespace-nowrap">
              {word.split('').map((char, charIdx) => (
                <span key={charIdx} className="char char-shimmer inline-block will-change-transform leading-[1.1]">
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div className="mt-16 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent relative">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gold shadow-[0_0_15px_#D4AF37]" />
        </div>

        {/* Technical Stats HUD */}
        <div 
          ref={statsRef}
          className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-20 w-full"
        >
          {STATS_DATA.map((stat) => (
            <Magnetic key={stat.id}>
              <div className="flex flex-col items-center group cursor-pointer p-4 rounded-xl hover:bg-white/[0.02] transition-colors duration-500">
                <span className="text-zinc-500 font-body text-[9px] tracking-[0.5em] uppercase mb-3 opacity-60 group-hover:opacity-100 transition-opacity">
                  {stat.label}
                </span>
                <span className="text-3xl lg:text-5xl font-heading font-black text-white group-hover:text-gold transition-all duration-500 text-glow-gold">
                  <ValueCounter value={stat.value} />
                </span>
              </div>
            </Magnetic>
          ))}
        </div>
      </div>

      {/* Floating Scroll Prompt */}
      <div 
        ref={scrollPromptRef}
        className="absolute bottom-12 flex flex-col items-center gap-4 opacity-0 group cursor-pointer"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span className="text-white/40 font-body text-[10px] tracking-[1em] uppercase group-hover:text-gold transition-colors duration-500">
          Ignite Stream
        </span>
        <div className="w-px h-16 bg-gradient-to-b from-gold/50 to-transparent relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-scanline" />
        </div>
      </div>
    </section>
  );
}
