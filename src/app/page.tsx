'use client';

import { Hero } from '@/components/sections/Hero';
import { Stats } from '@/components/sections/Stats';
import { ScrollScene } from '@/components/sections/ScrollScene';
import { LayoutGroup } from 'framer-motion';

/**
 * PRODUCTION-LEVEL MAIN ENTRY
 * High-performance layout with modular section components.
 */
export default function Home() {
  return (
    <main className="relative min-h-[500vh] bg-background overscroll-none selection:bg-white selection:text-black">
      {/* 
        1. HERO ENTRANCE 
        Perspective-based typographic reveals.
      */}
      <Hero />
      
      {/* 
        2. DATA BREAKDOWN 
        Scroll-triggered staggered stats.
      */}
      <Stats />

      {/* 
        3. CINEMATIC SCENE 
        Scrubbed 3D transform car animation with pinning.
      */}
      <ScrollScene />

      {/* 
        4. PREMIUM CTA SECTION 
        Abstract aesthetic with high-end interaction cues.
      */}
      <section className="relative h-[120vh] bg-background border-t border-white/5 flex flex-col items-center justify-center overflow-hidden">
          {/* Background Ambient Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,_rgba(255,255,255,0.03),_transparent)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,_rgba(255,255,255,0.02),_transparent)]" />

          <h2 className="relative z-10 text-[10vw] lg:text-[15vw] font-heading font-black text-white/5 uppercase select-none tracking-tighter hover:text-white/10 transition-colors duration-1000">
            EXPERIENCE
          </h2>

          <div className="mt-8 lg:mt-16 relative z-20 group cursor-pointer px-12 py-6 lg:px-20 lg:py-8 rounded-full bg-gold-light/[0.02] backdrop-blur-md overflow-hidden transition-all duration-700 hover:bg-gold-light/[0.05] hover:scale-105 hover:shadow-[0_0_40px_rgba(212,175,55,0.1)]">
            <div className="absolute inset-0 border border-gold-muted/30 rounded-full group-hover:border-gold-light/80 transition-all duration-700" />
            <span className="relative z-10 text-gold-muted font-body text-[10px] lg:text-sm tracking-[0.5em] lg:tracking-[1em] uppercase group-hover:text-gold-light group-hover:tracking-[1.2em] transition-all duration-700 ease-out">
                JOIN THE FUTURE
            </span>
          </div>

          <div className="mt-24 flex items-center gap-6 text-zinc-700 font-body text-[10px] tracking-widest uppercase pointer-events-none">
              <span className="w-12 h-[1px] bg-zinc-800" />
              <span>Shift into reality</span>
              <span className="w-12 h-[1px] bg-zinc-800" />
          </div>
      </section>

      {/* 
        5. PREMIUM MINIMAL FOOTER 
      */}
      <footer className="relative py-24 lg:py-32 border-t border-white/5 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-16 text-zinc-600 font-body text-[9px] lg:text-[10px] tracking-[0.4em] uppercase">
            <div className="flex flex-col gap-4 text-center md:text-left">
                <span className="text-white font-black text-xl tracking-ultra-wide logo-glow">ITZ FIZZ</span>
                <span className="opacity-40">Engineering the Motion</span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-8 lg:gap-16">
                <a href="#" className="hover:text-white hover:tracking-[0.6em] transition-all duration-500 ease-out">Innovation</a>
                <a href="#" className="hover:text-white hover:tracking-[0.6em] transition-all duration-500 ease-out">Dynamics</a>
                <a href="#" className="hover:text-white hover:tracking-[0.6em] transition-all duration-500 ease-out">Archive</a>
            </div>

            <span className="opacity-30">© 2026 EXPERIENTIAL UNIT</span>
        </div>

        <style jsx>{`
            .logo-glow {
                text-shadow: 0 0 20px rgba(255,255,255,0.05);
            }
        `}</style>
      </footer>
    </main>
  );
}
