import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Maintains an exact 1280x720 (16:9) stage scaled cleanly into any viewport
 * (desktop, tablet, mobile, fullscreen) with subtle mouse parallax tracking.
 */
export default function PresentationStage({ children, bgClass }) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateScale = () => {
      if (!containerRef.current) return;
      const { clientWidth, clientHeight } = containerRef.current;
      const nextScale = Math.min(clientWidth / 1280, clientHeight / 720);
      setScale(nextScale > 0 ? nextScale : 1);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    if (containerRef.current) observer.observe(containerRef.current);
    window.addEventListener('resize', updateScale);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: nx * 16, y: ny * 12 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouseOffset({ x: 0, y: 0 })}
      className="relative flex flex-1 w-full items-center justify-center overflow-hidden bg-[#030A0F]"
    >
      <div
        className="relative shrink-0 overflow-hidden rounded-lg shadow-[0_30px_90px_rgba(0,0,0,0.85)] ring-1 ring-white/10"
        style={{
          width: 1280,
          height: 720,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        {/* Background gradient + subtle mouse parallax layer */}
        <div className={`absolute inset-0 bg-gradient-to-br ${bgClass} transition-colors duration-700`} />
        <motion.div
          className="pointer-events-none absolute -inset-6 opacity-45"
          animate={{ x: -mouseOffset.x, y: -mouseOffset.y }}
          transition={{ type: 'spring', stiffness: 60, damping: 20 }}
          style={{
            background:
              'radial-gradient(circle at 22% 24%, rgba(45, 212, 191, 0.14), transparent 45%), radial-gradient(circle at 80% 75%, rgba(91, 185, 140, 0.12), transparent 45%)',
          }}
        />

        {/* Subtle documentary grain */}
        <div className="film-grain absolute inset-0 z-30" />

        {/* Subtle vignette */}
        <div
          className="pointer-events-none absolute inset-0 z-20"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 58%, rgba(2, 9, 14, 0.55) 100%)',
          }}
        />

        {/* Slide content */}
        <div className="relative z-10 h-full w-full">{children}</div>
      </div>
    </div>
  );
}
