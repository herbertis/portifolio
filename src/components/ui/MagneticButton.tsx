import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  ariaLabel?: string;
  target?: string;
  rel?: string;
  cursorLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  disabled = false,
  ariaLabel,
  target,
  rel,
  cursorLabel,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * 0.16, y: relY * 0.2 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const variantClasses: Record<string, string> = {
    primary:
      'bg-[#C6FF00] text-[#060708] hover:bg-[#D8FF4D] border border-[#C6FF00] font-medium',
    secondary:
      'bg-transparent text-[#F2F4F0] border border-[rgba(242,244,240,0.2)] hover:border-[#C6FF00] hover:text-[#C6FF00]',
    ghost:
      'bg-transparent text-[#9CA29B] hover:text-[#F2F4F0] border border-transparent',
  };

  const sharedClasses = `group relative inline-flex items-center justify-center gap-3 px-6 py-3.5 text-sm tracking-tight transition-colors duration-200 disabled:opacity-40 disabled:pointer-events-none ${variantClasses[variant]} ${className}`;

  const content = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={reduced ? undefined : { x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 320, damping: 24, mass: 0.4 }}
      className="inline-block"
      data-cursor={cursorLabel ?? 'action'}
    >
      {href ? (
        <a
          href={href}
          onClick={onClick}
          aria-label={ariaLabel}
          target={target}
          rel={rel}
          className={sharedClasses}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {children}
        </button>
      )}
    </motion.div>
  );

  return content;
};
