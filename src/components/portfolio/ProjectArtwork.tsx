import React from 'react';
import type { ArtworkVariant } from '../../types/portfolio';

interface ProjectArtworkProps {
  variant: ArtworkVariant;
  title: string;
  coverImageUrl?: string;
  status: string;
}

export const ProjectArtwork: React.FC<ProjectArtworkProps> = ({
  variant,
  title,
  coverImageUrl,
  status,
}) => {
  if (coverImageUrl) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0C0D10]">
        <img
          src={coverImageUrl}
          alt={`Prévia visual do projeto ${title}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0A0B0E]">
      {/* Subtle architectural schematic watermark */}
      <span className="pointer-events-none absolute top-4 left-4 z-10 border border-[rgba(242,244,240,0.14)] bg-[#060708]/80 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#9CA29B]">
        VISUAL SCHEMATIC · {status}
      </span>

      {variant === 'travel' && (
        <svg viewBox="0 0 800 500" className="h-full w-full" fill="none" aria-hidden="true">
          <rect width="800" height="500" fill="#0A0C0E" />
          {[100, 200, 300, 400, 500, 600, 700].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="500" stroke="rgba(242,244,240,0.04)" />
          ))}
          {[100, 200, 300, 400].map((y) => (
            <line key={y} x1="0" y1={y} x2="800" y2={y} stroke="rgba(242,244,240,0.04)" />
          ))}
          {/* Flight geodesic trajectory */}
          <path
            d="M110 340 Q 380 80, 680 185"
            stroke="#C6FF00"
            strokeWidth="1.8"
            strokeDasharray="6 6"
          />
          <path
            d="M110 340 Q 430 270, 680 185"
            stroke="rgba(242,244,240,0.22)"
            strokeWidth="1"
          />
          <circle cx="110" cy="340" r="6" fill="#C6FF00" />
          <circle cx="110" cy="340" r="20" stroke="#C6FF00" strokeOpacity="0.35" />
          <circle cx="405" cy="186" r="4" fill="#F2F4F0" />
          <circle cx="680" cy="185" r="6" fill="#C6FF00" />
          <circle cx="680" cy="185" r="24" stroke="#C6FF00" strokeOpacity="0.3" />
          {/* Interface comparator wireframe */}
          <rect x="440" y="290" width="290" height="140" fill="#060708" stroke="rgba(242,244,240,0.16)" />
          <rect x="462" y="314" width="110" height="8" fill="#C6FF00" fillOpacity="0.85" />
          <rect x="462" y="336" width="240" height="1" fill="rgba(242,244,240,0.14)" />
          <rect x="462" y="352" width="175" height="6" fill="rgba(242,244,240,0.24)" />
          <rect x="462" y="370" width="215" height="6" fill="rgba(242,244,240,0.14)" />
          <text x="110" y="382" fill="#9CA29B" fontFamily="JetBrains Mono" fontSize="11">GRU · ORIGIN</text>
          <text x="612" y="150" fill="#C6FF00" fontFamily="JetBrains Mono" fontSize="11">SAFE ROUTE //</text>
        </svg>
      )}

      {variant === 'japanese-delivery' && (
        <svg viewBox="0 0 800 500" className="h-full w-full" fill="none" aria-hidden="true">
          <rect width="800" height="500" fill="#090809" />
          <circle cx="400" cy="250" r="148" stroke="rgba(242,244,240,0.1)" />
          <circle cx="400" cy="250" r="88" fill="#E5483F" fillOpacity="0.14" stroke="#E5483F" strokeOpacity="0.65" />
          <circle cx="400" cy="250" r="34" fill="#E5483F" fillOpacity="0.88" />
          {/* Minimalist architectural bento partitions */}
          <rect x="110" y="90" width="180" height="320" stroke="rgba(242,244,240,0.12)" />
          <line x1="110" y1="210" x2="290" y2="210" stroke="rgba(242,244,240,0.1)" />
          <rect x="510" y="90" width="180" height="320" stroke="rgba(242,244,240,0.12)" />
          <line x1="510" y1="290" x2="690" y2="290" stroke="rgba(242,244,240,0.1)" />
          <text x="130" y="130" fill="#9CA29B" fontFamily="JetBrains Mono" fontSize="10" letterSpacing="2">OMAKASE UX</text>
          <text x="530" y="330" fill="#E5483F" fontFamily="JetBrains Mono" fontSize="10" letterSpacing="2">CURATED MENU</text>
        </svg>
      )}

      {variant === 'digital-banking' && (
        <svg viewBox="0 0 800 500" className="h-full w-full" fill="none" aria-hidden="true">
          <rect width="800" height="500" fill="#07080A" />
          {/* Layered perspective metallic card monoliths */}
          <rect
            x="220"
            y="120"
            width="380"
            height="230"
            stroke="rgba(242,244,240,0.14)"
            transform="rotate(-7 410 235)"
          />
          <rect
            x="210"
            y="135"
            width="380"
            height="230"
            fill="#0F1115"
            stroke="rgba(242,244,240,0.34)"
          />
          <rect
            x="244"
            y="174"
            width="46"
            height="34"
            stroke="#C6FF00"
            strokeWidth="1.2"
          />
          <line x1="244" y1="191" x2="290" y2="191" stroke="#C6FF00" strokeOpacity="0.5" />
          <line x1="267" y1="174" x2="267" y2="208" stroke="#C6FF00" strokeOpacity="0.5" />
          <line x1="244" y1="286" x2="554" y2="286" stroke="rgba(242,244,240,0.14)" />
          <text x="244" y="324" fill="#F2F4F0" fontFamily="JetBrains Mono" fontSize="11" letterSpacing="3">
            PRIVATE DIGITAL BANKING
          </text>
          <circle cx="536" cy="190" r="14" stroke="#C6FF00" strokeOpacity="0.6" />
          <circle cx="552" cy="190" r="14" stroke="rgba(242,244,240,0.35)" />
        </svg>
      )}

      {variant === 'dragons-gym' && (
        <svg viewBox="0 0 800 500" className="h-full w-full" fill="none" aria-hidden="true">
          <rect width="800" height="500" fill="#080607" />
          <polygon points="0,500 290,0 380,0 90,500" fill="#FF2E2E" fillOpacity="0.12" />
          <line x1="290" y1="0" x2="0" y2="500" stroke="#FF2E2E" strokeWidth="1.8" />
          <line x1="510" y1="0" x2="220" y2="500" stroke="rgba(242,244,240,0.15)" />
          <rect x="430" y="130" width="270" height="240" stroke="rgba(255,46,46,0.45)" />
          <text
            x="456"
            y="220"
            fill="#F2F4F0"
            fontFamily="Space Grotesk, sans-serif"
            fontWeight="700"
            fontSize="40"
            letterSpacing="-1"
          >
            DRAGONS
          </text>
          <text
            x="458"
            y="258"
            fill="#FF2E2E"
            fontFamily="JetBrains Mono"
            fontSize="12"
            letterSpacing="4"
          >
            HIGH-CONTRAST LP
          </text>
          <rect x="458" y="294" width="140" height="32" fill="#FF2E2E" />
          <text x="486" y="314" fill="#080607" fontFamily="JetBrains Mono" fontSize="10" fontWeight="600">
            CONVERSION CTA
          </text>
        </svg>
      )}

      {variant === 'xiaomi-linx' && (
        <svg viewBox="0 0 800 500" className="h-full w-full" fill="none" aria-hidden="true">
          <rect width="800" height="500" fill="#090A0C" />
          <rect x="110" y="96" width="260" height="310" stroke="rgba(242,244,240,0.28)" />
          <rect x="130" y="116" width="220" height="250" stroke="rgba(255,105,0,0.4)" />
          <circle cx="240" cy="210" r="44" stroke="#FF6900" strokeWidth="1.5" />
          <circle cx="240" cy="210" r="18" stroke="rgba(242,244,240,0.5)" />
          <rect x="420" y="120" width="260" height="60" stroke="rgba(242,244,240,0.16)" />
          <rect x="420" y="206" width="260" height="60" stroke="rgba(242,244,240,0.16)" />
          <rect x="420" y="292" width="260" height="60" stroke="#FF6900" strokeOpacity="0.6" />
          <text x="444" y="155" fill="#9CA29B" fontFamily="JetBrains Mono" fontSize="11">01 // PRODUCT ARCHITECTURE</text>
          <text x="444" y="241" fill="#9CA29B" fontFamily="JetBrains Mono" fontSize="11">02 // SPEC HIERARCHY</text>
          <text x="444" y="327" fill="#FF6900" fontFamily="JetBrains Mono" fontSize="11">03 // LANDING SYSTEM</text>
        </svg>
      )}

      {variant === 'urban-development' && (
        <svg viewBox="0 0 800 500" className="h-full w-full" fill="none" aria-hidden="true">
          <rect width="800" height="500" fill="#080A09" />
          {/* Architectural masterplan grid: 23 lots + leisure zone */}
          <rect x="92" y="76" width="616" height="348" stroke="rgba(242,244,240,0.18)" />
          {/* Top row: 12 lots */}
          {Array.from({ length: 12 }).map((_, i) => (
            <rect
              key={`top-${i}`}
              x={108 + i * 48}
              y="92"
              width="42"
              height="96"
              stroke="rgba(242,244,240,0.28)"
              fill="rgba(242,244,240,0.02)"
            />
          ))}
          {/* Central avenue */}
          <line x1="108" y1="216" x2="692" y2="216" stroke="#C6FF00" strokeOpacity="0.55" strokeDasharray="6 6" />
          <line x1="108" y1="256" x2="692" y2="256" stroke="#C6FF00" strokeOpacity="0.55" strokeDasharray="6 6" />
          {/* Bottom row: 11 lots */}
          {Array.from({ length: 11 }).map((_, i) => (
            <rect
              key={`bot-${i}`}
              x={108 + i * 44}
              y="284"
              width="38"
              height="120"
              stroke="rgba(242,244,240,0.28)"
              fill="rgba(242,244,240,0.02)"
            />
          ))}
          {/* Leisure area highlight */}
          <rect
            x="600"
            y="284"
            width="92"
            height="120"
            fill="rgba(198,255,0,0.1)"
            stroke="#C6FF00"
            strokeWidth="1.4"
          />
          <text x="614" y="346" fill="#C6FF00" fontFamily="JetBrains Mono" fontSize="9">LAZER</text>
          <text x="108" y="240" fill="#9CA29B" fontFamily="JetBrains Mono" fontSize="10" letterSpacing="2">
            23 TERRENOS · POUSO ALEGRE // IMPLANTAÇÃO CONCEITUAL
          </text>
        </svg>
      )}

      {variant === 'minimal-system' && (
        <svg viewBox="0 0 800 500" className="h-full w-full" fill="none" aria-hidden="true">
          <rect width="800" height="500" fill="#090A0D" />
          <rect x="140" y="100" width="520" height="300" stroke="rgba(242,244,240,0.2)" />
          <circle cx="400" cy="250" r="80" stroke="#C6FF00" strokeOpacity="0.6" />
          <line x1="140" y1="250" x2="660" y2="250" stroke="rgba(242,244,240,0.12)" />
          <line x1="400" y1="100" x2="400" y2="400" stroke="rgba(242,244,240,0.12)" />
        </svg>
      )}
    </div>
  );
};
