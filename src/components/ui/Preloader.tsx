import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrandMark } from './BrandMark';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('hi_preloader_seen');
  });

  useEffect(() => {
    if (!visible || reduced) {
      sessionStorage.setItem('hi_preloader_seen', '1');
      setVisible(false);
      onComplete();
      return;
    }

    let frame = 0;
    const start = performance.now();
    const duration = 760;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          sessionStorage.setItem('hi_preloader_seen', '1');
          setVisible(false);
          onComplete();
        }, 160);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, reduced, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[200] flex flex-col justify-between bg-[#060708] p-6 sm:p-10"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between border-b border-[rgba(242,244,240,0.09)] pb-4">
            <div className="flex items-center gap-3">
              <BrandMark size={24} className="text-[#F2F4F0]" />
              <span className="type-mono-label text-[#9CA29B]">
                HERBERT ISHIMURA // SYSTEM
              </span>
            </div>
            <span className="type-mono-label text-[#666C66]">BRASIL</span>
          </div>

          <div className="my-auto flex flex-col gap-6">
            <div className="flex items-baseline justify-between">
              <span className="font-display text-5xl font-semibold tracking-tight text-[#F2F4F0] sm:text-7xl">
                {String(progress).padStart(3, '0')}
              </span>
              <span className="type-mono-label text-[#C6FF00]">
                DESIGN / TECH / ENGINEERING
              </span>
            </div>
            <div className="h-[1px] w-full bg-[rgba(242,244,240,0.1)]">
              <div
                className="h-full bg-[#C6FF00] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between type-mono-label text-[#666C66]">
            <span>INITIALIZING EXPERIENCE</span>
            <span>{progress}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
