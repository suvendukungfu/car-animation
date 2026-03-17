'use client';

import { useLayoutEffect, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';
import { ANIMATION_CONFIG, SEQUENCE_CONFIG } from '@/lib/constants';

/**
 * PRODUCTION-LEVEL CANVAS SCROLL SCENE
 * High fidelity 60FPS image sequence rendering bound to scroll position.
 */
export function ScrollScene() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  
  const [loadedCount, setLoadedCount] = useState(0);

  // Preload Images Strategy
  useEffect(() => {
    let isMounted = true;
    
    // Instead of failing entirely if no images, we will keep track of them
    for (let i = 1; i <= SEQUENCE_CONFIG.frameCount; i++) {
      const img = new Image();
      // Generate paths like /images/car-sequence/1.jpg
      img.src = `${SEQUENCE_CONFIG.path}${i}${SEQUENCE_CONFIG.extension}`;
      
      img.onload = () => {
        if (!isMounted) return;
        setLoadedCount((prev) => prev + 1);
        imagesRef.current[i - 1] = img;
      };

      // If an image fails (e.g., user hasn't added them yet), we fallback
      img.onerror = () => {
        if (!isMounted) return;
        // Mock a failed image to avoid breaking the array index
        const fallback = new Image();
        imagesRef.current[i - 1] = fallback;
      };
    }

    return () => { isMounted = false; };
  }, []);

  // Main Canvas Setup & GSAP Scroll Logic
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (!triggerRef.current || !canvasRef.current || loadedCount === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    // Handle high DPI displays
    const dpr = window.devicePixelRatio || 1;
    
    // Lerping configuration
    const frames = {
      current: 0,
      target: 0,
    };
    
    let animationFrameId: number;

    const render = (frameIndex: number) => {
      // Ensure we stay within bounds
      const validIndex = Math.min(
        Math.max(0, Math.round(frameIndex)), 
        SEQUENCE_CONFIG.frameCount - 1
      );
      
      const img = imagesRef.current[validIndex];
      // Prevent drawing errors if image hasn't loaded or is invalid
      if (!img || !img.complete || img.naturalWidth === 0) return; 

      // Maintain aspect ratio cover logic
      const hRatio = canvas.width / img.width;
      const vRatio = canvas.height / img.height;
      const ratio = Math.max(hRatio, vRatio);
      
      const centerShift_x = (canvas.width - img.width * ratio) / 2;
      const centerShift_y = (canvas.height - img.height * ratio) / 2;

      // Clear before draw using specified dark bg (#1a1a1a)
      ctx.fillStyle = '#1a1a1a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.drawImage(
        img, 
        0, 0, img.width, img.height,
        centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
      );
    };

    // Responsive Canvas Sizing
    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      
      // CSS controls the display size, width/height handle internal resolution
      canvas.style.width = `${parent.clientWidth}px`;
      canvas.style.height = `${parent.clientHeight}px`;

      // Force render currently active frame to prevent blank canvas
      render(frames.current); 
    };

    // The continuously running rAF loop for ultra-smooth lerping
    const loop = () => {
      // Linear interpolation math: current = current + (target - current) * factor
      frames.current += (frames.target - frames.current) * 0.1;
      
      // Paint the interpolated frame to the canvas
      render(frames.current);
      animationFrameId = requestAnimationFrame(loop);
    };

    // Initial setups
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Start the render loop
    loop();

    // GSAP ScrollTrigger Sequence
    const mm = gsap.matchMedia();

    mm.add({
      isDesktop: "(min-width: 1024px)",
      isMobile: "(max-width: 1023px)",
    }, () => {
      
      // Progress-based Timeline handling layout scales and HUD
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "bottom bottom", // Tie to the full height of the wrapper
          scrub: false, 
          pin: containerRef.current, 
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            // 1. Map the scroll progress (0-1) to the total frame count
            frames.target = self.progress * (SEQUENCE_CONFIG.frameCount - 1);
            
            // 2. HUD Fading logic (fade in early, fade out late)
            const hudGroup = containerRef.current?.querySelector('.hud-overlay');
            if (hudGroup) {
               if (self.progress > 0.05 && self.progress < 0.9) {
                 gsap.to(hudGroup, { opacity: 1, duration: 0.5 });
               } else {
                 gsap.to(hudGroup, { opacity: 0, duration: 0.5 });
               }
            }

            // 3. Canvas Parallax Exit (Scale down and push back as it ends)
            if (self.progress > 0.85) {
               // Map 0.85-1.0 progress to a scale from 1 down to 0.95
               const outProgress = (self.progress - 0.85) / 0.15;
               const targetScale = 1 - (0.05 * outProgress);
               const targetBorder = 2 * outProgress; // 0vw to 2vw
               
               gsap.set(canvasRef.current, { 
                  scale: targetScale, 
                  borderRadius: `${targetBorder}vw` 
               });
            } else {
               gsap.set(canvasRef.current, { scale: 1, borderRadius: "0px" });
            }
          }
        }
      });

      return () => {
        tl.kill();
      };
    });

    return () => {
      mm.revert();
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [loadedCount]);

  // Loading Progress Bar width
  const loadProgress = (loadedCount / SEQUENCE_CONFIG.frameCount) * 100;

  return (
    <div 
      ref={triggerRef} 
      className="relative h-[400vh] lg:h-[600vh] bg-background border-t border-white/5"
    >
      <div 
        ref={containerRef}
        className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden"
      >
        {/* Loading Indicator for huge sequences */}
        {loadedCount < SEQUENCE_CONFIG.frameCount && (
          <div className="absolute z-50 flex flex-col items-center gap-4 inset-0 bg-background/80 backdrop-blur-md justify-center transition-opacity duration-1000">
            <span className="text-zinc-500 font-body text-xs tracking-widest uppercase">
              Initializing Sequence
            </span>
            <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
               <div 
                  className="h-full bg-white transition-all duration-300 ease-out"
                  style={{ width: `${loadProgress}%` }}
               />
            </div>
          </div>
        )}

        <canvas 
          ref={canvasRef}
          className="will-change-transform transform-gpu block touch-none"
        />

        {/* Dynamic HUD Overlays (Scroll triggered text phases) */}
        <div className="hud-overlay absolute inset-0 pointer-events-none flex flex-col justify-end p-8 lg:p-16 z-20 opacity-0 will-change-opacity">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full border-t border-white/10 pt-8">
               <div className="flex flex-col gap-2">
                 <span className="text-zinc-600 font-body text-[10px] tracking-widest uppercase">Phase</span>
                 <span className="text-white text-sm tracking-wider uppercase font-body">01 / Motion</span>
               </div>
               <div className="hidden md:flex flex-col gap-2">
                 <span className="text-zinc-600 font-body text-[10px] tracking-widest uppercase">Status</span>
                 <span className="text-white text-sm tracking-wider uppercase font-body flex items-center gap-2">
                   <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Active
                 </span>
               </div>
            </div>
        </div>
      </div>
    </div>
  );
}
