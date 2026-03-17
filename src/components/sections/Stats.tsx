'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { cn } from '@/lib/utils';

interface StatsProps {
  className?: string;
}

const stats = [
  { label: 'Success Rate', value: '98%' },
  { label: 'Active Users', value: '120K+' },
  { label: 'Avg Rating', value: '4.9' },
  { label: 'Support', value: '24/7' },
];

export function Stats({ className }: StatsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const tl = gsap.timeline({
      delay: 2.5, // Start after hero headline
      defaults: { ease: 'power3.out' }
    });

    tl.fromTo(
      itemsRef.current,
      {
        opacity: 0,
        y: 40,
        filter: 'blur(10px)',
      },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 1.5,
        stagger: 0.2,
      }
    );
  }, []);

  return (
    <section 
      ref={containerRef}
      className={cn(
        "relative py-24 md:py-32 bg-background border-t border-white/5",
        className
      )}
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
        {stats.map((stat, idx) => (
          <div 
            key={stat.label}
            ref={(el) => { itemsRef.current[idx] = el; }}
            className="flex flex-col gap-4"
          >
            <span className="text-5xl md:text-7xl font-heading font-black text-white/90">
              {stat.value}
            </span>
            <span className="text-zinc-500 font-body text-xs md:text-sm tracking-widest uppercase">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
