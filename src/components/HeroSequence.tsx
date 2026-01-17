"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useSpring } from "framer-motion";

interface HeroSequenceProps {
    frameCount: number;
}

export const HeroSequence = ({ frameCount }: HeroSequenceProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Smooth out the scroll progress for a premium feel
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    const frameIndex = useTransform(smoothProgress, [0, 1], [0, frameCount - 1]);

    useEffect(() => {
        const preloadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            const promises = [];

            for (let i = 0; i < frameCount; i++) {
                const img = new Image();
                const frameNumber = i.toString().padStart(3, "0");
                img.src = `/coffee-animation/frame_${frameNumber}.jpg`;

                const promise = new Promise((resolve) => {
                    img.onload = resolve;
                    img.onerror = resolve; // Continue even if some frames fail
                });

                loadedImages.push(img);
                promises.push(promise);
            }

            await Promise.all(promises);
            setImages(loadedImages);
            setIsLoading(false);
        };

        preloadImages();
    }, [frameCount]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext("2d");

        const render = () => {
            if (!canvas || !context || images.length === 0) return;

            const currentFrame = Math.round(frameIndex.get());
            const img = images[currentFrame] || images[0];

            // Clear and draw
            context.clearRect(0, 0, canvas.width, canvas.height);

            // Responsive scaling (internal resolution)
            const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
            const x = (canvas.width / 2) - (img.width / 2) * scale;
            const y = (canvas.height / 2) - (img.height / 2) * scale;

            // Enable high-quality smoothing
            context.imageSmoothingEnabled = true;
            context.imageSmoothingQuality = "high";

            context.drawImage(img, x, y, img.width * scale, img.height * scale);
        };

        const handleResize = () => {
            if (canvas) {
                const dpr = window.devicePixelRatio || 1;
                // Logical size (for CSS)
                canvas.style.width = `${window.innerWidth}px`;
                canvas.style.height = `${window.innerHeight}px`;
                // Physical size (for drawing)
                canvas.width = window.innerWidth * dpr;
                canvas.height = window.innerHeight * dpr;

                // Trigger a re-render immediately on scale change
                render();
            }
        };

        const unsubscribe = frameIndex.on("change", render);

        handleResize();
        window.addEventListener("resize", handleResize);

        // Initial render
        if (!isLoading) {
            render();
        }

        return () => {
            unsubscribe();
            window.removeEventListener("resize", handleResize);
        };
    }, [images, frameIndex, isLoading]);

    return (
        <div ref={containerRef} className="relative h-[400vh] w-full">
            <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#050505] transform-gpu">
                <canvas
                    ref={canvasRef}
                    className="block h-full w-full"
                    style={{
                        willChange: "transform",
                        imageRendering: "crisp-edges"
                    }}
                />
                {isLoading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#050505] text-white/50">
                        <div className="flex flex-col items-center gap-4">
                            <div className="h-12 w-12 animate-spin rounded-full border-2 border-white/20 border-t-white" />
                            <p className="text-sm font-medium tracking-widest uppercase">Steeping...</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
