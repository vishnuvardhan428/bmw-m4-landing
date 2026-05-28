"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion, useMotionValueEvent } from "framer-motion";

const FRAME_COUNT = 240;

export default function SequencePlayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll();
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  
  // Transform scroll progress (0 to 1) to frame index (1 to 240)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, FRAME_COUNT]);

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      // Format number to 3 digits: 001, 002, etc.
      const frameNum = i.toString().padStart(3, "0");
      img.src = `/sequence/ezgif-frame-${frameNum}.jpg`;
      
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          console.log("All frames loaded");
          // Draw first frame when all are loaded
          drawFrame(1);
        }
      };
      
      loadedImages.push(img);
    }
    
    setImages(loadedImages);
    
    // Draw first frame immediately if it's already cached
    if (loadedImages[0]?.complete) {
      drawFrame(1);
    }
  }, []);

  const drawFrame = (index: number) => {
    if (!canvasRef.current || images.length === 0) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    // Ensure index is within bounds
    const safeIndex = Math.max(1, Math.min(index, FRAME_COUNT));
    const img = images[safeIndex - 1];
    
    if (img && img.complete) {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Calculate scaling to cover the canvas
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const x = (canvas.width / 2) - (img.width / 2) * scale;
      const y = (canvas.height / 2) - (img.height / 2) * scale;
      
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        drawFrame(Math.round(frameIndex.get()));
      }
    };

    handleResize(); // Initial size
    window.addEventListener("resize", handleResize);
    
    return () => window.removeEventListener("resize", handleResize);
  }, [images]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    requestAnimationFrame(() => drawFrame(Math.round(latest)));
  });

  return (
    <div className="fixed inset-0 w-full h-full z-0 bg-black pointer-events-none">
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover opacity-80 mix-blend-screen"
      />
      {/* Subtle radial gradient to blend the edges */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#050505] opacity-60" />
    </div>
  );
}
