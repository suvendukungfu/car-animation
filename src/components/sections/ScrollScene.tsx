'use client';

import { useLayoutEffect, useEffect, useRef, useState, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';
import { SEQUENCE_CONFIG } from '@/lib/constants';

/**
 * PRODUCTION-LEVEL CANVAS SCROLL SCENE
 * Ultra-premium 60FPS image sequence rendering with cinematic grain & technical HUD.
 */
export function ScrollScene() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  
  const [loadedCount, setLoadedCount] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  // Preload Images Strategy
  useEffect(() => {
    let active = true;
    setIsMounted(true);
    
    for (let i = 1; i <= SEQUENCE_CONFIG.frameCount; i++) {
      const img = new Image();
      img.src = `${SEQUENCE_CONFIG.path}${i}${SEQUENCE_CONFIG.extension}`;
      
      img.onload = () => {
        if (!active) return;
        setLoadedCount((prev) => prev + 1);
        imagesRef.current[i - 1] = img;
      };

      img.onerror = () => {
        if (!active) return;
        setLoadedCount((prev) => prev + 1);
        const fallback = new Image();
        imagesRef.current[i - 1] = fallback;
      };
    }

    return () => { active = false; };
  }, []);

  const visualizerSeeds = useMemo(() => 
    [1,2,3,4,5,6,7,8].map(() => ({
      height: Math.random() * 20 + 4,
      duration: 0.6 + Math.random() * 0.4
    })), []);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (!triggerRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const dpr = window.devicePixelRatio || 1;
    let velocity = 0;
    
    const frames = {
      current: 0,
      target: 0,
    };
    
    let animationFrameId: number;

    const render = (frameIndex: number) => {
      const validIndex = Math.min(
        Math.max(0, Math.round(frameIndex)), 
        SEQUENCE_CONFIG.frameCount - 1
      );
      
      const img = imagesRef.current[validIndex];
      if (!img || !img.complete || img.naturalWidth === 0) return; 

      const hRatio = canvas.width / img.width;
      const vRatio = canvas.height / img.height;
      const ratio = Math.min(hRatio, vRatio);
      
      const centerShift_x = (canvas.width - img.width * ratio) / 2;
      const centerShift_y = (canvas.height - img.height * ratio) / 2;

      // Deep Shadow Floor - Grounding the car
      const shadowGradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height * 0.75, 40,
        canvas.width / 2, canvas.height * 0.75, canvas.width * 0.5
      );
      shadowGradient.addColorStop(0, 'rgba(0,0,0,0.8)');
      shadowGradient.addColorStop(0.5, 'rgba(0,0,0,0.3)');
      shadowGradient.addColorStop(1, 'rgba(0,0,0,0)');
      
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = shadowGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();

      // Draw car with high-end post effects
      ctx.save();
      const speedBlur = Math.min(Math.abs(velocity) * 1.5, 8);
      
      // Cinematic sharpening and color grading
      ctx.filter = `contrast(1.2) brightness(1.05) saturate(1.15) blur(${speedBlur}px)`;

      ctx.drawImage(
        img, 
        0, 0, img.width, img.height,
        centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
      );
      ctx.restore();

      // Sharp Overlay - Maintains focal detail during motion blur
      if (speedBlur < 2.5) {
        ctx.globalAlpha = 0.4;
        ctx.filter = 'contrast(1.3) brightness(1.1) saturate(1.2)';
        ctx.drawImage(
          img, 
          0, 0, img.width, img.height,
          centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
        );
        ctx.globalAlpha = 1.0;
      }
    };

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      canvas.style.width = `${parent.clientWidth}px`;
      canvas.style.height = `${parent.clientHeight}px`;
      render(frames.current); 
    };

    const getTargetFrame = (progress: number) => {
      const totalFrames = SEQUENCE_CONFIG.frameCount - 1;
      // Snapping to keyframes for dramatic pause
      const easedProgress = gsap.utils.pipe(
        gsap.utils.snap([0, 0.42, 0.68, 0.95]),
        (v: number) => gsap.utils.interpolate(progress, v, 0.2)
      )(progress);
      return easedProgress * totalFrames;
    };

    const damping = 0.94; // Smoother natural deceleration
    const stiffness = 0.06; 

    const loop = () => {
      const force = (frames.target - frames.current) * stiffness;
      velocity = (velocity + force) * damping;
      frames.current += velocity;
      
      render(frames.current);
      animationFrameId = requestAnimationFrame(loop);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    loop();

    const mm = gsap.matchMedia();

    mm.add({
      isDesktop: "(min-width: 1024px)",
      isMobile: "(max-width: 1023px)",
    }, () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: false, 
          pin: containerRef.current, 
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            frames.target = getTargetFrame(self.progress);
            
            // Advanced cinematic camera drift
            const yDrift = Math.sin(self.progress * Math.PI) * 50;
            const xDrift = Math.cos(self.progress * Math.PI * 0.5) * 20;
            const zoomAmount = 0.08;
            const scrollScale = 1.1 - (self.progress * zoomAmount);
            
            gsap.set(canvasRef.current, { 
              y: yDrift,
              x: xDrift,
              scale: scrollScale,
            });

            const hudGroup = containerRef.current?.querySelector('.hud-overlay');
            const phaseLabel = containerRef.current?.querySelector('.phase-label');
            const detailLabel = containerRef.current?.querySelector('.technical-detail');

            if (hudGroup) {
               const isVisible = self.progress > 0.02 && self.progress < 0.98;
               gsap.to(hudGroup, { 
                 opacity: isVisible ? 1 : 0,
                 filter: isVisible ? 'blur(0px)' : 'blur(20px)',
                 y: isVisible ? 0 : 40,
                 duration: 0.8,
                 ease: "luxury"
               });

               gsap.to('.cinema-bar-top', { y: isVisible ? 0 : '-101%', duration: 1.2, ease: "luxury" });
               gsap.to('.cinema-bar-bottom', { y: isVisible ? 0 : '101%', duration: 1.2, ease: "luxury" });
            }

            const triggerGlitch = () => {
              containerRef.current?.classList.add('glitch-active');
              setTimeout(() => containerRef.current?.classList.remove('glitch-active'), 500);
            };

            // Dynamic Technical Readout
            if (phaseLabel && detailLabel) {
              const currentPhase = self.progress < 0.35 ? "ST_01 // AERODYNAMICS" : self.progress < 0.7 ? "ST_02 // CARBON CORE" : "ST_03 // V10 POWER";
              const currentDetail = self.progress < 0.35 ? "Drag Coefficient: 0.33 Cx" : self.progress < 0.7 ? "Monocoque: T600 Carbon Fiber" : "Torque: 600 Nm @ 6,500 rpm";

              if (phaseLabel.textContent !== currentPhase) {
                triggerGlitch();
                gsap.fromTo([phaseLabel, detailLabel], { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6, ease: "luxury" });
                phaseLabel.textContent = currentPhase;
                detailLabel.textContent = currentDetail;
              }
            }
          }
        }
      });

      return () => tl.kill();
    });

    return () => {
      mm.revert();
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  const loadProgress = (loadedCount / SEQUENCE_CONFIG.frameCount) * 100;

  return (
    <div 
      ref={triggerRef} 
      className="relative h-[450vh] lg:h-[700vh] bg-obsidian"
    >
      <div 
        ref={containerRef}
        className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden"
      >
        {isMounted && loadedCount < SEQUENCE_CONFIG.frameCount && (
          <div className="fixed inset-0 z-[110] bg-obsidian flex flex-col items-center justify-center p-8 transition-opacity duration-1000">
             <div className="flex flex-col items-center gap-6 max-w-sm w-full">
                <div className="relative w-24 h-24 flex items-center justify-center border border-gold/20 technical-border">
                   <span className="text-white font-heading font-black text-4xl text-glow-gold">F</span>
                   <div className="absolute inset-x-0 bottom-0 h-1 bg-gold shadow-[0_0_20px_#D4AF37]" style={{ width: `${loadProgress}%` }} />
                </div>
                <div className="w-full flex justify-between font-heading text-[10px] tracking-[0.5em] text-zinc-500 uppercase">
                    <span>initializing_stream</span>
                    <span className="text-gold">{Math.round(loadProgress)}%</span>
                </div>
                <span className="text-[7px] font-body tracking-[1.5em] text-zinc-700 uppercase animate-pulse">
                  System Boot Sequence // Huracán Nat_4K
                </span>
             </div>
          </div>
        )}

        <canvas 
          ref={canvasRef}
          className="will-change-transform transform-gpu block touch-none scale-110"
        />

        {/* Cinematic Overlays */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,_transparent_20%,_#050505_95%)] z-10 opacity-70" />
        <div className="absolute top-0 left-0 w-full h-[30vh] bg-gradient-to-b from-black to-transparent pointer-events-none z-10 opacity-60" />
        <div className="absolute bottom-0 left-0 w-full h-[30vh] bg-gradient-to-t from-black to-transparent pointer-events-none z-10 opacity-60" />

        {/* Cinema Letterboxing */}
        <div className="absolute inset-0 pointer-events-none z-30">
           <div className="cinema-bar-top absolute top-0 left-0 w-full h-[15vh] glass-strong translate-y-[-101%] flex items-end justify-center pb-10">
              <span className="text-zinc-600 font-heading text-[9px] tracking-[1em] uppercase opacity-40">Elite Cinematic Preview // Nat_4K</span>
           </div>
           <div className="cinema-bar-bottom absolute bottom-0 left-0 w-full h-[15vh] glass-strong translate-y-[101%] flex items-start justify-center pt-10">
              <span className="text-zinc-600 font-heading text-[9px] tracking-[1em] uppercase opacity-40">Antigravity Design Lab // All Rights Reserved</span>
           </div>
        </div>

        {/* Technical HUD Overlay */}
        <div className="hud-overlay absolute inset-0 pointer-events-none flex flex-col justify-between p-12 lg:p-24 z-40 opacity-0 will-change-opacity overflow-hidden">
            <div className="flex justify-between items-start">
               <div className="flex flex-col gap-3">
                  <div className="flex items-end gap-1.5 h-10 px-4 border-l border-gold/40 bg-white/[0.02]">
                     {isMounted && visualizerSeeds.map((seed, i) => (
                        <div 
                          key={i} 
                          className="w-1 bg-gold/40" 
                          style={{ 
                            height: `${seed.height}px`, 
                            animation: `pulse ${seed.duration}s infinite alternate ease-in-out` 
                          }} 
                        />
                     ))}
                  </div>
                  <div className="flex flex-col -gap-1">
                    <span className="text-[9px] tracking-[0.5em] uppercase font-black text-white px-4">Stream_v.240.SC</span>
                    <span className="text-[#D4AF37] text-[8px] tracking-[0.8em] uppercase px-4 opacity-70">SENSORS_ACTIVE // 325_KH</span>
                  </div>
               </div>
               
               <div className="text-right flex flex-col gap-1 items-end pt-2">
                  <div className="flex items-center gap-3">
                     <span className="text-gold animate-pulse text-[10px]">●</span>
                     <span className="text-[10px] tracking-[0.6em] uppercase font-bold text-white">LIVE_TELEMETRY</span>
                  </div>
                  <span className="text-zinc-500 text-[8px] tracking-[0.8em] uppercase mt-1">SANT:AGATA BOLOGNESE // IT</span>
               </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 w-full pt-12 border-t border-white/[0.05]">
               <div className="flex flex-col gap-3">
                 <span className="text-zinc-600 font-body text-[9px] tracking-[0.6em] uppercase font-black">Status_Phase</span>
                 <div className="flex flex-col">
                    <span className="phase-label text-white text-sm lg:text-xl tracking-[0.3em] font-heading font-black">ST_01 // THE GENESIS</span>
                    <span className="technical-detail text-gold/60 text-[8px] tracking-[0.5em] uppercase mt-2 font-body">Drag Coefficient: 0.33 Cx</span>
                 </div>
               </div>
               <div className="hidden md:flex flex-col gap-3 ml-auto">
                 <span className="text-zinc-600 font-body text-[9px] tracking-[0.6em] uppercase font-black">Coordinate</span>
                 <span className="text-white text-[10px] tracking-[0.8em] uppercase font-body">44.659° N // 11.125° E</span>
               </div>
               <div className="hidden md:flex flex-col gap-3 ml-auto text-right">
                 <span className="text-zinc-600 font-body text-[9px] tracking-[0.6em] uppercase font-black">Performance</span>
                 <span className="text-white text-[10px] tracking-[0.8em] uppercase font-body font-black">URUS_STREAM_STABLE</span>
               </div>
            </div>
        </div>
      </div>
    </div>
  );
}
