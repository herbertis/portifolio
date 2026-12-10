import React from 'react';

interface BrandMarkProps {
  className?: string;
  size?: number;
}

/**
 * Geometric Monolith Emblem for Herbert Ishimura.
 * Represents the convergence of Design (vertical plane), Technology (structural bridge),
 * and Software Engineering (precision accent axis).
 */
export const BrandMark: React.FC<BrandMarkProps> = ({ className = '', size = 28 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <rect
      x="1"
      y="1"
      width="34"
      height="34"
      stroke="currentColor"
      strokeOpacity="0.22"
      strokeWidth="1"
    />
    <path
      d="M9 9V27M18 9V27M9 18H18"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="square"
    />
    <path
      d="M25.5 13V27"
      stroke="#C6FF00"
      strokeWidth="2.2"
      strokeLinecap="square"
    />
    <rect x="24.2" y="8.2" width="2.6" height="2.6" fill="#C6FF00" />
  </svg>
);
