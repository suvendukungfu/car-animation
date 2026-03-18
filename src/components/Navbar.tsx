'use client';

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { cn } from '@/lib/utils';
import { Magnetic } from '@/components/ui/Magnetic';

/**
 * LUXURY FLOATING NAVBAR
 * Staggered entry with technical hover interactions and ultra-smooth state transitions.
 */
export function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Initial State
      gsap.set('.logo', { x: -40, opacity: 0 });
      gsap.set('.nav-item', { y: -20, opacity: 0 });
      gsap.set('.cta', { x: 40, opacity: 0 });

      // 2. Entrance Animation
      const tl = gsap.timeline({ delay: 1.8 });

      tl.to('.logo', { x: 0, opacity: 1, duration: 1.4, ease: "luxury" })
        .to('.nav-item', { 
          y: 0, 
          opacity: 1, 
          duration: 1.2, 
          stagger: 0.1, 
          ease: "expo.out" 
        }, "-=1")
        .to('.cta', { x: 0, opacity: 1, duration: 1.4, ease: "luxury" }, "-=1");
    }, navRef);

    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      ctx.revert();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav 
      ref={navRef}
      className={cn(
        "fixed left-1/2 -translate-x-1/2 z-[100] transition-all duration-1000 w-full px-6 lg:px-12",
        scrolled 
          ? "top-6 max-w-[95%] lg:max-w-[1000px] glass-pill py-3 px-10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]" 
          : "top-0 max-w-full py-10 bg-gradient-to-b from-black/80 to-transparent"
      )}
    >
      <div className="flex justify-between items-center w-full">
        {/* LOGO ENGINE */}
        <div className="logo flex items-center group cursor-pointer select-none">
          <Magnetic>
             <div className="relative w-11 h-11 border border-white/10 group-hover:border-gold/60 flex items-center justify-center transition-all duration-700 technical-border">
                <span className="text-white font-heading font-black text-sm group-hover:text-gold transition-colors">F</span>
                <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
             </div>
          </Magnetic>
          <div className="ml-5 flex flex-col items-start pt-0.5">
             <span className="text-white font-heading font-black text-xs lg:text-base tracking-[0.3em] uppercase group-hover:text-gold group-hover:text-glow-gold transition-all duration-700 leading-none char-shimmer">
                ITZ <span className="text-gold">FIZZ</span>
             </span>
             <span className="text-zinc-500 text-[6px] lg:text-[7px] tracking-[0.8em] uppercase mt-2 font-body font-bold opacity-60 group-hover:opacity-100 transition-all">
                HURACÁN // SERIES.v240
             </span>
          </div>
        </div>

        {/* NAVIGATION LINKS */}
        <div 
          ref={linksRef} 
          className={cn(
            "hidden lg:flex items-center gap-12 transition-all duration-700",
            scrolled ? "opacity-100 translate-y-0" : "opacity-90"
          )}
        >
          {['EXPERIENCE', 'PERFORMANCE', 'DNA'].map((item, i) => (
            <div key={item} className="nav-item">
              <Magnetic>
                <NavLink href={`#${item.toLowerCase()}`}>{item}</NavLink>
              </Magnetic>
            </div>
          ))}
        </div>

        {/* ACTION COMMANDS */}
        <div className="cta flex items-center gap-6">
          <div className={cn("hidden lg:block transition-all duration-500", scrolled && "opacity-0 invisible pointer-events-none")}>
            <Magnetic>
              <button className="text-[10px] font-body tracking-[0.4em] text-zinc-500 hover:text-white transition-colors duration-500">
                CMD // SEARCH
              </button>
            </Magnetic>
          </div>
          
          <Magnetic>
            <button className={cn(
              "group relative overflow-hidden transition-all duration-1000 glass-pill backdrop-blur-3xl",
              scrolled 
                ? "px-6 py-2 border-gold/40" 
                : "px-8 py-3 border-white/10 hover:border-gold/40"
            )}>
               <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-luxury" />
               <div className="absolute inset-0 bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl scale-125" />
               <span className={cn(
                 "relative font-heading font-black tracking-[0.4em] group-hover:text-black transition-all duration-700 flex items-center gap-3",
                 scrolled ? "text-[8px]" : "text-[10px]"
               )}>
                  INQUIRE
                  <span className="w-1.5 h-1.5 rounded-full bg-gold group-hover:bg-black transition-colors animate-pulse" />
               </span>
            </button>
          </Magnetic>
        </div>
      </div>
    </nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a 
      href={href} 
      className="group relative text-[9px] font-heading font-bold tracking-[0.4em] overflow-hidden py-2"
    >
      <span className="relative z-10 block group-hover:-translate-y-full transition-transform duration-700 ease-luxury text-white/50 group-hover:text-gold">
        {children}
      </span>
      <span className="absolute top-0 left-0 w-full h-full flex items-center translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-luxury text-white text-glow-gold">
        {children}
      </span>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-gold/50 group-hover:w-full transition-all duration-700 ease-luxury" />
    </a>
  );
}
