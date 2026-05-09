"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

const TOTAL_FRAMES = 89;

export default function SequenceScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);
  
  // Track scroll position
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Pre-load frames on mount
  useEffect(() => {
    let loadedCount = 0;
    const imgArray: HTMLImageElement[] = [];

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
        const img = new Image();
        // Load naming convention Video_Project_2_[001-089].jpg
        const paddedIndex = i.toString().padStart(3, '0');
        img.src = `/frames/Video_Project_2_${paddedIndex}.jpg`;
        img.onload = () => {
          loadedCount++;
          // Show once we have basic amount of frames loaded to prevent long stalls
          if (loadedCount >= Math.min(TOTAL_FRAMES, 20)) {
            setLoaded(true);
          }
        };
        imgArray.push(img);
    }
    setImages(imgArray);
  }, []);

  // Map 0-1 scroll progress to 0-88 frame index
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, TOTAL_FRAMES - 1]);

  useEffect(() => {
    if (!loaded || !canvasRef.current || images.length === 0) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let lastRenderedIndex = -1;

    const render = () => {
        const indexValue = frameIndex.get();
        const currentFrameIndex = Math.min(
            TOTAL_FRAMES - 1,
            Math.max(0, Math.round(indexValue))
        );

        if (currentFrameIndex !== lastRenderedIndex && images[currentFrameIndex] && images[currentFrameIndex].complete) {
            const img = images[currentFrameIndex];
            
            // Draw deep black background seamlessly blending edges
            ctx.fillStyle = "#000000";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            const hRatio = canvas.width / img.width;
            const vRatio = canvas.height / img.height;
            const ratio = Math.min(hRatio, vRatio); // Object-fit: contain
            
            const centerShift_x = (canvas.width - img.width * ratio) / 2;
            const centerShift_y = (canvas.height - img.height * ratio) / 2;

            ctx.drawImage(
                img,
                0, 0, img.width, img.height,
                centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
            );
            
            lastRenderedIndex = currentFrameIndex;
        }
        animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
        cancelAnimationFrame(animationFrameId);
    };
  }, [loaded, frameIndex, images]);

  useEffect(() => {
      const handleResize = () => {
          if (canvasRef.current) {
              canvasRef.current.width = window.innerWidth;
              canvasRef.current.height = window.innerHeight;
              // Force draw update on resize
              setLoaded(l => !l);
              setTimeout(() => setLoaded(l => !l), 10);
          }
      };
      
      handleResize();
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
  }, []);

  // -- Text Overlay Timings --
  // Intro (0% to 15%)
  const opacityText1 = useTransform(scrollYProgress, [0, 0.05, 0.15, 0.2], [0, 1, 1, 0]);
  const yText1 = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  // Next Text (25% to 45%)
  const opacityText2 = useTransform(scrollYProgress, [0.25, 0.3, 0.4, 0.45], [0, 1, 1, 0]);
  const xText2 = useTransform(scrollYProgress, [0.25, 0.4], [50, 0]);

  // Action Text (55% to 75%)
  const opacityText3 = useTransform(scrollYProgress, [0.55, 0.6, 0.7, 0.75], [0, 1, 1, 0]);
  const scaleText3 = useTransform(scrollYProgress, [0.55, 0.7], [0.9, 1.1]);

  // CTA Text (85% onwards)
  const opacityText4 = useTransform(scrollYProgress, [0.85, 0.9, 1], [0, 1, 1]);
  const yText4 = useTransform(scrollYProgress, [0.85, 0.9], [50, 0]);

  return (
    <div ref={containerRef} className="relative w-full h-[400vh] bg-black">
      {!loaded && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 border-4 border-white/10 border-t-[#8b5cf6] rounded-full animate-spin shadow-[0_0_15px_rgba(139,92,246,0.5)]"></div>
            <p className="mt-4 text-white/50 tracking-widen text-sm uppercase">Entering the Shadows...</p>
          </div>
        </div>
      )}

      <div className="sticky top-0 w-full h-screen overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        
        {/* Texts Layers */}
        <motion.div style={{ opacity: opacityText1, y: yText1 }} className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 p-4">
            <div className="text-center">
                <h1 className="text-5xl md:text-7xl font-bold text-white/90 tracking-tighter mix-blend-difference mb-2">
                    RemX.
                </h1>
                <p className="text-2xl md:text-4xl text-white/70 font-medium">Step Into the Shadows.</p>
            </div>
        </motion.div>

        <motion.div style={{ opacity: opacityText2, x: xText2 }} className="absolute inset-y-0 left-0 flex items-center px-8 md:px-32 pointer-events-none z-10 w-full md:w-2/3">
            <div className="text-left mix-blend-screen">
                <h2 className="text-4xl md:text-6xl font-bold text-white/90 tracking-tight leading-tight drop-shadow-2xl">
                    Intelligent Background <br className="hidden md:block"/> Extraction.
                </h2>
                <p className="mt-6 text-xl text-white/60 font-light max-w-sm">
                    Separating the mysterious from the mundane with pixel-perfect accuracy.
                </p>
            </div>
        </motion.div>

        <motion.div style={{ opacity: opacityText3, scale: scaleText3 }} className="absolute inset-y-0 right-0 flex items-center px-8 md:px-32 justify-end pointer-events-none z-10 w-full md:w-2/3">
            <div className="text-right">
                <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-[#8b5cf6] drop-shadow-[0_0_15px_rgba(139,92,246,0.6)]">
                    Seamless <br className="md:hidden"/> Reconstruction.
                </h2>
                <p className="mt-6 text-xl text-white/60 font-light ml-auto max-w-sm drop-shadow-md">
                    Re-envisioning what lies behind with generative precision.
                </p>
            </div>
        </motion.div>

        <motion.div style={{ opacity: opacityText4, y: yText4 }} className="absolute inset-x-0 bottom-32 flex flex-col items-center justify-center pointer-events-auto z-20">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white/90 mb-8 drop-shadow-lg text-center px-4">
                Uncover the Subject.
            </h2>
            <button 
                onClick={() => document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-transparent hover:bg-[#8b5cf6] text-white rounded-full font-medium transition-all duration-300 border border-white/20 hover:border-transparent shadow-none hover:shadow-[0_0_30px_rgba(139,92,246,0.6)] backdrop-blur-md"
            >
                Start Background Removal
            </button>
        </motion.div>
      </div>
    </div>
  );
}
