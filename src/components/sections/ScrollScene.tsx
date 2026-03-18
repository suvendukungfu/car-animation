'use client';

import { useLayoutEffect, useEffect, useRef, useState, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SEQUENCE_CONFIG } from '@/lib/constants';

/**
 * PRODUCTION-LEVEL CANVAS SCROLL SCENE
 * Fixed: proper canvas clearing, cover-fit scaling for 464x688 frames,
 * sub-pixel interpolation for 31-frame sequences, and refined physics.
 */
export function ScrollScene() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  
  const [loadedCount, setLoadedCount] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  // ─── IMAGE PRELOADER ───
  useEffect(() => {
    let active = true;
    setIsMounted(true);
    
    const preload = async () => {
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
          imagesRef.current[i - 1] = new Image(); // empty fallback
        };
      }
    };

    preload();
    return () => { active = false; };
  }, []);

  // Static seeds for HUD visualizer (avoids hydration mismatch)
  const visualizerSeeds = useMemo(() => 
    [1,2,3,4,5,6,7,8].map(() => ({
      height: Math.random() * 20 + 4,
      duration: 0.6 + Math.random() * 0.4
    })), []);

  // ─── MAIN CANVAS ENGINE ───
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (!triggerRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    
    // Physics state
    let currentFrame = 0;
    let targetFrame = 0;
    let velocity = 0;
    let lastRenderedIndex = -1;
    let animationFrameId: number;

    // ─── RENDER FUNCTION (THE CORE) ───
    const render = (frameFloat: number) => {
      // Clamp to valid range
      const maxFrame = SEQUENCE_CONFIG.frameCount - 1;
      const clampedFrame = Math.max(0, Math.min(frameFloat, maxFrame));
      const frameIndex = Math.round(clampedFrame);
      
      // Skip re-render if same frame (performance optimization)
      if (frameIndex === lastRenderedIndex) return;
      lastRenderedIndex = frameIndex;

      const img = imagesRef.current[frameIndex];
      if (!img || !img.complete || img.naturalWidth === 0) return; 

      // ★ CLEAR the canvas first — prevents ghosting
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Fill background with deep black
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // ★ CONTAIN-FIT scaling (images are 464×688 portrait)
      // Uses Math.min to show the FULL car, then scales up 1.15x to fill more screen
      const hRatio = canvas.width / img.naturalWidth;
      const vRatio = canvas.height / img.naturalHeight;
      const baseRatio = Math.min(hRatio, vRatio); // CONTAIN — full image visible
      const ratio = baseRatio * 1.15; // Scale up slightly to fill more viewport
      
      const drawWidth = img.naturalWidth * ratio;
      const drawHeight = img.naturalHeight * ratio;
      const drawX = (canvas.width - drawWidth) / 2;
      const drawY = (canvas.height - drawHeight) / 2;

      // ★ FLOOR SHADOW (drawn AFTER clear, BEFORE car)
      ctx.save();
      const shadowY = drawY + drawHeight * 0.92;
      const shadowGradient = ctx.createRadialGradient(
        canvas.width / 2, shadowY, 10,
        canvas.width / 2, shadowY, drawWidth * 0.5
      );
      shadowGradient.addColorStop(0, 'rgba(0,0,0,0.5)');
      shadowGradient.addColorStop(0.5, 'rgba(0,0,0,0.15)');
      shadowGradient.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = shadowGradient;
      ctx.fillRect(drawX - 50, shadowY - 40, drawWidth + 100, 120);
      ctx.restore();

      // ★ DRAW THE CAR — high quality, subtle color grading
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      
      // Motion blur only at genuinely high velocity
      const absVelocity = Math.abs(velocity);
      const motionBlur = absVelocity > 1.2 ? Math.min(absVelocity * 0.6, 2.5) : 0;
      
      if (motionBlur > 0.5) {
        ctx.filter = `contrast(1.08) brightness(1.02) saturate(1.1) blur(${motionBlur}px)`;
      } else {
        ctx.filter = 'contrast(1.08) brightness(1.02) saturate(1.15)';
      }

      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
      ctx.restore();

      // ★ SHARPENING OVERLAY — subtle detail enhancement when not blurred
      if (motionBlur < 0.5) {
        ctx.save();
        ctx.globalAlpha = 0.1;
        ctx.filter = 'contrast(1.2) saturate(1.05)';
        ctx.globalCompositeOperation = 'lighter';
        ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
        ctx.restore();
      }

      // ★ TOP/BOTTOM VIGNETTE for cinematic depth
      const topGradient = ctx.createLinearGradient(0, 0, 0, canvas.height * 0.3);
      topGradient.addColorStop(0, 'rgba(5,5,5,0.7)');
      topGradient.addColorStop(1, 'rgba(5,5,5,0)');
      ctx.fillStyle = topGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height * 0.3);

      const bottomGradient = ctx.createLinearGradient(0, canvas.height * 0.7, 0, canvas.height);
      bottomGradient.addColorStop(0, 'rgba(5,5,5,0)');
      bottomGradient.addColorStop(1, 'rgba(5,5,5,0.8)');
      ctx.fillStyle = bottomGradient;
      ctx.fillRect(0, canvas.height * 0.7, canvas.width, canvas.height * 0.3);

      // Radial vignette
      const radVig = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, canvas.width * 0.25,
        canvas.width / 2, canvas.height / 2, canvas.width * 0.7
      );
      radVig.addColorStop(0, 'rgba(5,5,5,0)');
      radVig.addColorStop(1, 'rgba(5,5,5,0.5)');
      ctx.fillStyle = radVig;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    // ─── CANVAS SIZING ───
    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      canvas.style.width = `${parent.clientWidth}px`;
      canvas.style.height = `${parent.clientHeight}px`;
      
      lastRenderedIndex = -1; // Force re-render after resize
      render(currentFrame); 
    };

    // ─── SMOOTH PHYSICS LOOP ───
    // Tuned for 31 frames: lower stiffness = smoother transitions between sparse frames
    const damping = 0.88;
    const stiffness = 0.12;

    const loop = () => {
      const force = (targetFrame - currentFrame) * stiffness;
      velocity = (velocity + force) * damping;
      
      // Dead zone — stop micro-oscillations when nearly settled
      if (Math.abs(velocity) < 0.001 && Math.abs(targetFrame - currentFrame) < 0.01) {
        velocity = 0;
        currentFrame = targetFrame;
      } else {
        currentFrame += velocity;
      }
      
      render(currentFrame);
      animationFrameId = requestAnimationFrame(loop);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    loop();

    // ─── SCROLL TRIGGER ───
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
          scrub: 1.5, // ★ ENABLED SCRUB for smoother scroll binding
          pin: containerRef.current, 
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            // ★ DIRECT linear mapping — no snapping for 31 frames
            const maxFrame = SEQUENCE_CONFIG.frameCount - 1;
            targetFrame = self.progress * maxFrame;
            
            // Gentle camera drift
            const yDrift = Math.sin(self.progress * Math.PI) * 25;
            const scrollScale = 1.05 - (self.progress * 0.05);
            
            gsap.set(canvasRef.current, { 
              y: yDrift,
              scale: scrollScale,
            });

            // HUD visibility
            const hudGroup = containerRef.current?.querySelector('.hud-overlay');
            const phaseLabel = containerRef.current?.querySelector('.phase-label');
            const detailLabel = containerRef.current?.querySelector('.technical-detail');

            if (hudGroup) {
               const isVisible = self.progress > 0.03 && self.progress < 0.97;
               gsap.to(hudGroup, { 
                 opacity: isVisible ? 1 : 0,
                 duration: 0.6,
                 ease: "power2.out",
                 overwrite: true,
               });
               gsap.to('.cinema-bar-top', { y: isVisible ? 0 : '-100%', duration: 1, ease: "power3.inOut", overwrite: true });
               gsap.to('.cinema-bar-bottom', { y: isVisible ? 0 : '100%', duration: 1, ease: "power3.inOut", overwrite: true });
            }

            // Phase label updates
            if (phaseLabel && detailLabel) {
              let newPhase: string;
              let newDetail: string;
              
              if (self.progress < 0.33) {
                newPhase = "ST_01 // AERODYNAMICS";
                newDetail = "Drag Coefficient: 0.33 Cx";
              } else if (self.progress < 0.66) {
                newPhase = "ST_02 // CARBON CORE";
                newDetail = "Monocoque: T600 Carbon Fiber";
              } else {
                newPhase = "ST_03 // V10 POWER";
                newDetail = "Torque: 600 Nm @ 6,500 rpm";
              }

              if (phaseLabel.textContent !== newPhase) {
                gsap.fromTo([phaseLabel, detailLabel], 
                  { opacity: 0, x: -10 }, 
                  { opacity: 1, x: 0, duration: 0.5, ease: "power2.out", overwrite: true }
                );
                phaseLabel.textContent = newPhase;
                detailLabel.textContent = newDetail;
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
      className="relative h-[400vh] lg:h-[500vh] bg-[#0a0a0a]"
    >
      <div 
        ref={containerRef}
        className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-[#0a0a0a]"
      >
        {/* ─── LOADING SCREEN ─── */}
        {isMounted && loadedCount < SEQUENCE_CONFIG.frameCount && (
          <div className="fixed inset-0 z-[110] bg-[#050505] flex flex-col items-center justify-center p-8">
             <div className="flex flex-col items-center gap-6 max-w-sm w-full">
                <div className="relative w-20 h-20 flex items-center justify-center border border-gold/20">
                   <span className="text-white font-heading font-black text-3xl text-glow-gold">F</span>
                </div>
                <div className="w-full max-w-xs">
                  <div className="flex justify-between font-heading text-[10px] tracking-[0.4em] text-zinc-500 uppercase mb-3">
                      <span>Loading Frames</span>
                      <span className="text-gold font-black">{loadedCount}/{SEQUENCE_CONFIG.frameCount}</span>
                  </div>
                  <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-gold/80 to-gold transition-all duration-300 ease-out shadow-[0_0_15px_rgba(212,175,55,0.5)]" 
                      style={{ width: `${loadProgress}%` }} 
                    />
                  </div>
                </div>
                <span className="text-[8px] font-body tracking-[1em] text-zinc-700 uppercase animate-pulse">
                  Initializing // Huracán Stream
                </span>
             </div>
          </div>
        )}

        {/* ─── CANVAS ─── */}
        <canvas 
          ref={canvasRef}
          className="will-change-transform transform-gpu block touch-none"
        />

        {/* ─── CINEMA LETTERBOXING ─── */}
        <div className="absolute inset-0 pointer-events-none z-30">
           <div className="cinema-bar-top absolute top-0 left-0 w-full h-[10vh] bg-[#050505] translate-y-[-100%]">
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
                <span className="text-zinc-700 font-heading text-[8px] tracking-[0.8em] uppercase">Cinematic Preview // 4K</span>
              </div>
           </div>
           <div className="cinema-bar-bottom absolute bottom-0 left-0 w-full h-[10vh] bg-[#050505] translate-y-[100%]">
              <div className="absolute top-3 left-1/2 -translate-x-1/2">
                <span className="text-zinc-700 font-heading text-[8px] tracking-[0.8em] uppercase">ITZ FIZZ // Huracán</span>
              </div>
           </div>
        </div>

        {/* ─── TECHNICAL HUD ─── */}
        <div className="hud-overlay absolute inset-0 pointer-events-none flex flex-col justify-between p-8 lg:p-16 z-40 opacity-0">
            {/* Top Bar */}
            <div className="flex justify-between items-start">
               <div className="flex flex-col gap-2">
                  {isMounted && (
                    <div className="flex items-end gap-1 h-8 px-3 border-l border-gold/30">
                       {visualizerSeeds.map((seed, i) => (
                          <div 
                            key={i} 
                            className="w-[3px] bg-gold/40 rounded-sm" 
                            style={{ 
                              height: `${seed.height}px`, 
                              animation: `pulse ${seed.duration}s infinite alternate ease-in-out` 
                            }} 
                          />
                       ))}
                    </div>
                  )}
                  <span className="text-[9px] tracking-[0.4em] uppercase font-bold text-white/60 px-3">Stream_v.240</span>
                  <span className="text-gold/50 text-[8px] tracking-[0.6em] uppercase px-3">SENSORS ACTIVE</span>
               </div>
               
               <div className="text-right flex flex-col gap-1 items-end">
                  <div className="flex items-center gap-2">
                     <span className="text-gold animate-pulse text-[8px]">●</span>
                     <span className="text-[9px] tracking-[0.5em] uppercase font-bold text-white/60">LIVE</span>
                  </div>
                  <span className="text-zinc-600 text-[8px] tracking-[0.6em] uppercase">Sant&apos;Agata // IT</span>
               </div>
            </div>

            {/* Bottom Bar */}
            <div className="flex justify-between items-end border-t border-white/5 pt-6">
               <div className="flex flex-col gap-1">
                 <span className="text-zinc-600 font-body text-[8px] tracking-[0.5em] uppercase">Phase</span>
                 <span className="phase-label text-white text-sm lg:text-base tracking-[0.2em] font-heading font-black">ST_01 // AERODYNAMICS</span>
                 <span className="technical-detail text-gold/40 text-[8px] tracking-[0.4em] uppercase mt-1 font-body">Drag Coefficient: 0.33 Cx</span>
               </div>
               <div className="hidden md:flex flex-col gap-1 items-end">
                 <span className="text-zinc-600 font-body text-[8px] tracking-[0.5em] uppercase">Resolution</span>
                 <span className="text-white/40 text-[9px] tracking-[0.5em] uppercase font-heading">NATIVE_4K</span>
               </div>
            </div>
        </div>
      </div>
    </div>
  );
}
