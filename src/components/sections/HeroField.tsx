import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Architectural kinetic wireframe & coordinate field.
 * Reacts subtly to pointer coordinates on desktop without heavy GPU overhead.
 */
export const HeroField: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const layerARef = useRef<SVGGElement>(null);
  const layerBRef = useRef<SVGGElement>(null);
  const reticleRef = useRef<SVGGElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onPointerMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;

      if (layerARef.current) {
        layerARef.current.setAttribute(
          'transform',
          `translate(${(currentX * 18).toFixed(2)}, ${(currentY * 14).toFixed(2)})`
        );
      }
      if (layerBRef.current) {
        layerBRef.current.setAttribute(
          'transform',
          `translate(${(-currentX * 26).toFixed(2)}, ${(-currentY * 20).toFixed(2)}) rotate(${(currentX * 4).toFixed(2)} 600 400)`
        );
      }
      if (reticleRef.current) {
        reticleRef.current.setAttribute(
          'transform',
          `translate(${(currentX * 42).toFixed(2)}, ${(currentY * 32).toFixed(2)})`
        );
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onPointerMove);
      cancelAnimationFrame(rafId);
    };
  }, [reduced]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle architectural spotlight */}
      <div
        className="absolute -top-32 right-[-10%] h-[580px] w-[580px] rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(198,255,0,0.22) 0%, rgba(198,255,0,0.03) 45%, transparent 72%)',
        }}
      />

      <svg
        className="h-full w-full opacity-80"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="axisGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C6FF00" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#C6FF00" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Layer A: Precision architectural grid planes */}
        <g ref={layerARef}>
          <line x1="820" y1="0" x2="820" y2="800" stroke="rgba(242,244,240,0.06)" />
          <line x1="1010" y1="0" x2="1010" y2="800" stroke="rgba(242,244,240,0.04)" />
          <line x1="0" y1="540" x2="1200" y2="540" stroke="rgba(242,244,240,0.05)" />
          <rect
            x="760"
            y="140"
            width="320"
            height="320"
            stroke="rgba(242,244,240,0.08)"
            strokeWidth="1"
          />
          <rect
            x="800"
            y="180"
            width="240"
            height="240"
            stroke="rgba(198,255,0,0.16)"
            strokeDasharray="4 6"
            strokeWidth="1"
          />
        </g>

        {/* Layer B: Kinetic geometric monolith prism */}
        <g ref={layerBRef}>
          <circle
            cx="920"
            cy="300"
            r="210"
            stroke="rgba(242,244,240,0.07)"
            strokeWidth="1"
          />
          <circle
            cx="920"
            cy="300"
            r="142"
            stroke="rgba(242,244,240,0.11)"
            strokeWidth="1"
          />
          <polygon
            points="920,130 1070,300 920,470 770,300"
            stroke="url(#axisGlow)"
            strokeWidth="1.2"
          />
          <line
            x1="710"
            y1="300"
            x2="1130"
            y2="300"
            stroke="rgba(242,244,240,0.08)"
          />
          <line
            x1="920"
            y1="90"
            x2="920"
            y2="510"
            stroke="rgba(242,244,240,0.08)"
          />
        </g>

        {/* Layer C: Precision crosshair & Acid Lime datum node */}
        <g ref={reticleRef}>
          <circle cx="920" cy="300" r="4" fill="#C6FF00" />
          <circle
            cx="920"
            cy="300"
            r="18"
            stroke="#C6FF00"
            strokeOpacity="0.5"
            strokeWidth="1"
          />
          <path
            d="M920 272V282M920 318V328M892 300H902M938 300H948"
            stroke="#C6FF00"
            strokeOpacity="0.7"
            strokeWidth="1"
          />
          <text
            x="952"
            y="296"
            fill="rgba(198,255,0,0.7)"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            letterSpacing="2"
          >
            SYS // 01
          </text>
          <text
            x="952"
            y="312"
            fill="rgba(242,244,240,0.35)"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9"
            letterSpacing="1.6"
          >
            DESIGN × TECH × ENG
          </text>
        </g>
      </svg>
    </div>
  );
};
