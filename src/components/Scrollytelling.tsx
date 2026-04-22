import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';

const FRAME_COUNT = 240;
const ZOOM_FACTOR = 1.35;

export function Scrollytelling({ onLoadingProgress }: { onLoadingProgress: (progress: number) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const frameIndexRef = useRef(0);
  const mousePos = useRef({ x: 0, y: 0 });

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    const preloadImages = async () => {
      for (let i = 1; i <= FRAME_COUNT; i++) {
        const img = new Image();
        const frameNumber = i.toString().padStart(3, '0');
        img.src = `/frames/ezgif-frame-${frameNumber}.jpg`;
        
        img.onload = () => {
          loadedCount++;
          const progress = (loadedCount / FRAME_COUNT) * 100;
          onLoadingProgress(progress);
          
          if (loadedCount === FRAME_COUNT) {
            setImages(loadedImages);
            setIsLoaded(true);
          }
        };

        img.onerror = () => {
          // Handle missing frames gracefully for demo
          loadedCount++;
          const progress = (loadedCount / FRAME_COUNT) * 100;
          onLoadingProgress(progress);
          if (loadedCount === FRAME_COUNT) {
            setImages(loadedImages);
            setIsLoaded(true);
          }
        };

        loadedImages.push(img);
      }
    };

    preloadImages();
  }, [onLoadingProgress]);

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const img = images[index];

    if (!canvas || !ctx || !img || !img.complete) return;

    const { width: cw, height: ch } = canvas;
    const { width: iw, height: ih } = img;

    // Object-fit: cover math with ZOOM_FACTOR
    const imageAspectRatio = iw / ih;
    const canvasAspectRatio = cw / ch;

    let renderWidth, renderHeight, xOffset, yOffset;

    if (canvasAspectRatio > imageAspectRatio) {
      renderWidth = cw * ZOOM_FACTOR;
      renderHeight = (cw / imageAspectRatio) * ZOOM_FACTOR;
    } else {
      renderHeight = ch * ZOOM_FACTOR;
      renderWidth = (ch * imageAspectRatio) * ZOOM_FACTOR;
    }

    xOffset = (cw - renderWidth) / 2;
    yOffset = (ch - renderHeight) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, xOffset, yOffset, renderWidth, renderHeight);
  }, [images]);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        drawFrame(frameIndexRef.current);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, [drawFrame]);

  // Scroll Mapping
  useEffect(() => {
    if (!isLoaded) return;

    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollFraction = window.scrollY / scrollHeight;
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.floor(scrollFraction * FRAME_COUNT)
      );

      if (frameIndex !== frameIndexRef.current) {
        frameIndexRef.current = frameIndex;
        requestAnimationFrame(() => drawFrame(frameIndex));
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isLoaded, drawFrame]);

  // Mouse Parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPercent = (clientX / window.innerWidth) - 0.5;
      const yPercent = (clientY / window.innerHeight) - 0.5;

      gsap.to(canvasRef.current, {
        x: -xPercent * 50, // Shift in opposite direction
        y: -yPercent * 50,
        duration: 1.2,
        ease: 'power2.out'
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 z-0 bg-black overflow-hidden">
      <canvas
        ref={canvasRef}
        className="w-full h-full pointer-events-none scale-[1.05]"
        style={{ backfaceVisibility: 'hidden' }}
      />
      {/* Background Overlay for Readability */}
      <div className="absolute inset-0 bg-black/40 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60 pointer-events-none" />
    </div>
  );
}
