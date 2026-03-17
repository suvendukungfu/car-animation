import { Hero } from '@/components/sections/Hero';
import { Stats } from '@/components/sections/Stats';
import { ScrollScene } from '@/components/sections/ScrollScene';

export default function Home() {
  return (
    <main className="relative bg-background">
      {/* Introduction */}
      <Hero />
      
      {/* Stats Breakdown */}
      <Stats />

      {/* Main Scroll Animation */}
      <ScrollScene />

      {/* Filler Section to enable more scroll and show continuation */}
      <section className="h-screen bg-background border-t border-white/5 flex flex-col items-center justify-center">
          <h2 className="text-6xl md:text-9xl font-heading font-black text-white/10 uppercase select-none">
            ITZ FIZZ
          </h2>
          <div className="mt-12 group cursor-pointer border border-white/10 hover:border-white/40 transition-colors px-12 py-6 rounded-full">
            <span className="text-zinc-400 font-body text-sm tracking-[0.4em] uppercase group-hover:text-white transition-colors">
                Experience It Now
            </span>
          </div>
      </section>

      {/* Dark Footer */}
      <footer className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12 text-zinc-500 font-body text-xs tracking-widest uppercase">
            <span>© 2026 ITZ FIZZ EXPERIENCE</span>
            <div className="flex gap-12">
                <a href="#" className="hover:text-white transition-colors">Instagram</a>
                <a href="#" className="hover:text-white transition-colors">X</a>
                <a href="#" className="hover:text-white transition-colors">Behance</a>
            </div>
        </div>
      </footer>
    </main>
  );
}
