'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface ZondaScrollCanvasProps {
  totalFrames: number;
  imageFolderPath: string;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export function ZondaScrollCanvas({ 
  totalFrames, 
  imageFolderPath,
  containerRef
}: ZondaScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  
  // High-performance refs (no React state involved)
  const meta = useRef({
    currentFrame: 0,
    targetFrame: 0,
    isLoaded: false,
    dimensions: { width: 0, height: 0, ratio: 1, x: 0, y: 0, dpr: 1 }
  });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // Core Engine: Calculate canvas layout only when viewport changes
    const updateDimensions = () => {
      const canvas = canvasRef.current;
      const img = imagesRef.current[0];
      if (!canvas || !img) return;

      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      
      // Update canvas backing store
      canvas.width = width * dpr;
      canvas.height = height * dpr;

      const hRatio = width / img.width;
      const vRatio = height / img.height;
      const ratio = Math.min(hRatio, vRatio); // Contain

      meta.current.dimensions = {
        width: img.width * ratio,
        height: img.height * ratio,
        ratio: ratio,
        x: (width - img.width * ratio) / 2,
        y: (height - img.height * ratio) / 2,
        dpr: dpr
      };
    };

    const loadImages = async () => {
      const loaded: HTMLImageElement[] = [];
      const promises = [];

      for (let i = 1; i <= totalFrames; i++) {
        const img = new Image();
        img.src = `${imageFolderPath}${i}.jpg`;
        loaded[i-1] = img;
        promises.push(new Promise((resolve) => {
          img.onload = resolve;
          img.onerror = resolve;
        }));
      }

      await Promise.all(promises);
      imagesRef.current = loaded;
      meta.current.isLoaded = true;
      updateDimensions();
      startLoop();
    };

    // Dedicated Cinematic Render Loop (60FPS + Lerp)
    const render = () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      const img = imagesRef.current[Math.round(meta.current.currentFrame)];

      if (!canvas || !ctx || !img || !img.complete) return;

      const { dpr, x, y, width, height } = meta.current.dimensions;
      
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); // Precision reset
      ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
      
      // Dark background fill
      ctx.fillStyle = '#1a1a1a';
      ctx.fillRect(0, 0, canvas.width / dpr, canvas.height / dpr);

      ctx.drawImage(img, 0, 0, img.width, img.height, x, y, width, height);
    };

    const startLoop = () => {
      const loop = () => {
        if (!meta.current.isLoaded) return;
        
        // Linear Interpolation (Lerp) for cinematic "floaty" stop
        // current += (target - current) * factor
        const lerpFactor = 0.1; // Lower = smoother/lazy, Higher = snappier
        const diff = meta.current.targetFrame - meta.current.currentFrame;
        
        if (Math.abs(diff) > 0.001) {
           meta.current.currentFrame += diff * lerpFactor;
           render();
        }
        
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    };

    // Map Scroll progress directly to the Target Frame
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        meta.current.targetFrame = self.progress * (totalFrames - 1);
      }
    });

    loadImages();

    window.addEventListener('resize', updateDimensions);
    return () => {
      window.removeEventListener('resize', updateDimensions);
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, [totalFrames, imageFolderPath, containerRef]);

  return (
    <canvas 
      ref={canvasRef}
      className="w-full h-full object-cover will-change-transform"
      style={{ background: '#1a1a1a' }}
    />
  );
}
