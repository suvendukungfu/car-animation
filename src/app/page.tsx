'use client';

import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/sections/Hero';
import { ScrollScene } from '@/components/sections/ScrollScene';
import { Stats } from '@/components/sections/Stats';
import { SmoothScroll } from '@/components/ui/SmoothScroll';
import { cn } from '@/lib/utils';

/**
 * PRODUCTION-GRADE LAMBORGHINI SHOWCASE
 * Orchestrates the full luxury scrollytelling experience.
 */
export default function Home() {
  return (
    <main className="bg-obsidian min-h-screen selection:bg-gold selection:text-black">
      {/* 🎬 Cinematic Global Overlays */}
      <div className="noise-overlay" />
      <div className="vignette" />
      
      {/* 🚀 Advanced smooth scroll engine initialization */}
      <SmoothScroll />
      
      {/* 🏛️ Modern Navigation */}
      <Navbar />

      {/* 🎬 Hero Section */}
      <Hero />

      {/* 📊 Technical Readout (Scroll Triggered) */}
      <Stats />

      {/* 🎞️ The Experience (Scroll Controlled Engine) */}
      <ScrollScene />

      {/* 🌉 Elite Footer */}
      <footer className="relative py-48 px-12 border-t border-white/[0.03] bg-obsidian flex flex-col items-center gap-20 overflow-hidden">
        {/* Background mark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none">
           <span className="text-white font-heading font-black text-[25vw] tracking-tighter leading-none whitespace-nowrap">
              LAMBORGHINI
           </span>
        </div>

        <div className="relative z-10 flex flex-col items-center gap-8">
           <div className="w-16 h-16 border border-gold/40 flex items-center justify-center text-2xl font-heading font-black text-gold technical-border animate-float hover:border-gold transition-all duration-700 cursor-pointer">
              F
           </div>
           
           <div className="flex flex-col items-center">
              <span className="text-white font-heading font-black text-3xl lg:text-5xl tracking-[0.6em] uppercase text-glow-gold">
                 ITZ <span className="text-gold">FIZZ</span>
              </span>
              <span className="text-zinc-600 font-body text-[10px] tracking-[1.5em] uppercase mt-2">
                 HURACÁN SERIES
              </span>
           </div>
        </div>
        
        <div className="relative z-10 flex flex-wrap justify-center gap-16 text-[10px] font-heading font-bold tracking-[0.6em] text-zinc-500 uppercase">
           {['Instagram', 'Twitter', 'Behance', 'YouTube'].map((link) => (
              <a 
                key={link} 
                href="#" 
                className="hover:text-gold hover:scale-110 transition-all duration-500 ease-luxury py-2"
              >
                 {link}
              </a>
           ))}
        </div>

        <div className="relative z-10 flex flex-col items-center gap-4 text-center max-w-2xl">
           <div className="w-12 h-px bg-gold/30 mb-4" />
           <p className="text-zinc-500 font-body text-[9px] tracking-[0.8em] uppercase leading-relaxed">
             Precision Engineering meets High Fidelity Artistry. <br/> 
             <span className="text-zinc-700">Digital Experience by Antigravity Series.</span>
           </p>
        </div>

        <div className="relative z-10 text-zinc-800 font-heading text-[1.5vw] font-black tracking-[2em] uppercase opacity-20 mt-12 mb-[-80px] whitespace-nowrap pb-20">
           ©2026_HURACÁN_ITZ_FIZZ
        </div>
      </footer>
    </main>
  );
}
