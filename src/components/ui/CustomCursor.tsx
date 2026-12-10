import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Subtle desktop-only trailing reticle.
 * Never hides or replaces the native cursor, preserving full usability and accessibility.
 */
export const CustomCursor: React.FC = () => {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<'default' | 'action' | 'view'>('default');
  const [label, setLabel] = useState<string>('');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { damping: 32, stiffness: 360, mass: 0.4 });
  const springY = useSpring(cursorY, { damping: 32, stiffness: 360, mass: 0.4 });

  useEffect(() => {
    if (reduced) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateEnabled = () => setEnabled(finePointer.matches);
    updateEnabled();
    finePointer.addEventListener('change', updateEnabled);

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null;
      if (cursorEl) {
        const val = cursorEl.getAttribute('data-cursor') || 'action';
        if (val === 'action') {
          setMode('action');
          setLabel('');
        } else {
          setMode('view');
          setLabel(val);
        }
      } else if (target?.closest('a, button, input, textarea, select')) {
        setMode('action');
        setLabel('');
      } else {
        setMode('default');
        setLabel('');
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      finePointer.removeEventListener('change', updateEnabled);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reduced, cursorX, cursorY]);

  if (reduced || !enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[150] hidden lg:block"
      style={{
        x: springX,
        y: springY,
        opacity: visible ? 1 : 0,
      }}
    >
      <motion.div
        animate={{
          width: mode === 'view' ? 76 : mode === 'action' ? 38 : 22,
          height: mode === 'view' ? 76 : mode === 'action' ? 38 : 22,
          borderColor:
            mode === 'default'
              ? 'rgba(242, 244, 240, 0.25)'
              : 'rgba(198, 255, 0, 0.85)',
          backgroundColor:
            mode === 'view' ? 'rgba(198, 255, 0, 0.12)' : 'rgba(198, 255, 0, 0)',
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="-translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border backdrop-blur-[1px]"
      >
        {mode === 'view' && label && (
          <span className="font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-[#C6FF00]">
            {label}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
};
