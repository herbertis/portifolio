import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';

interface Discipline {
  id: string;
  number: string;
  title: string;
  description: string;
  keywords: string[];
  visualCaption: string;
}

const DISCIPLINES: Discipline[] = [
  {
    id: 'product-design',
    number: '01',
    title: 'Product Design',
    description:
      'Estratégia de produto, estruturação de soluções, arquitetura de informação e experiência do usuário.',
    keywords: ['Estratégia', 'Arquitetura de Informação', 'Fluxos de Valor', 'Estruturação'],
    visualCaption: 'SYSTEM ARCHITECTURE // PROBLEM → STRUCTURE',
  },
  {
    id: 'ui-ux-design',
    number: '02',
    title: 'UI/UX Design',
    description:
      'Pesquisa, wireframes, prototipação, design systems, interfaces e usabilidade.',
    keywords: ['Wireframes', 'Prototipação', 'Design Systems', 'Usabilidade'],
    visualCaption: 'PRECISION GRID // SCALE & HIERARCHY',
  },
  {
    id: 'frontend-dev',
    number: '03',
    title: 'Front-end Development',
    description:
      'Desenvolvimento de interfaces responsivas, componentes reutilizáveis, interações e experiências web.',
    keywords: ['React & TypeScript', 'Responsividade', 'Componentização', 'Web Semântica'],
    visualCaption: 'RESPONSIVE VIEWPORT // COMPONENT TOKENS',
  },
  {
    id: 'creative-dev',
    number: '04',
    title: 'Creative Development',
    description:
      'Experiências interativas, animações, movimento, storytelling digital e experimentação visual.',
    keywords: ['GSAP & Motion', 'Storytelling Digital', 'Microinterações', 'Direção de Arte'],
    visualCaption: 'KINETIC TIMING // CUBIC-BEZIER RHYTHM',
  },
  {
    id: 'software-engineering',
    number: '05',
    title: 'Software Engineering',
    description:
      'Arquitetura de software, engenharia de requisitos, metodologias ágeis e qualidade de desenvolvimento.',
    keywords: ['Engenharia de Requisitos', 'Arquitetura', 'Processos Ágeis', 'Qualidade'],
    visualCaption: 'LAYERED SYSTEMS // REQUIREMENTS & QUALITY',
  },
];

const DisciplineGraphic: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'product-design':
      return (
        <svg viewBox="0 0 360 280" className="h-full w-full" fill="none" aria-hidden="true">
          <rect x="28" y="34" width="90" height="48" stroke="rgba(242,244,240,0.3)" />
          <rect x="135" y="116" width="90" height="48" stroke="#C6FF00" strokeWidth="1.4" />
          <rect x="242" y="198" width="90" height="48" stroke="rgba(242,244,240,0.3)" />
          <rect x="242" y="34" width="90" height="48" stroke="rgba(242,244,240,0.16)" strokeDasharray="3 4" />
          <path d="M118 58H180V116" stroke="rgba(242,244,240,0.35)" />
          <path d="M180 164V222H242" stroke="#C6FF00" />
          <path d="M225 140H287V82" stroke="rgba(242,244,240,0.22)" strokeDasharray="3 4" />
          <circle cx="180" cy="140" r="4" fill="#C6FF00" />
          <text x="42" y="62" fill="#9CA29B" fontFamily="JetBrains Mono" fontSize="9">CONTEXT</text>
          <text x="148" y="144" fill="#C6FF00" fontFamily="JetBrains Mono" fontSize="9">PRODUCT</text>
          <text x="255" y="226" fill="#F2F4F0" fontFamily="JetBrains Mono" fontSize="9">OUTCOME</text>
        </svg>
      );

    case 'ui-ux-design':
      return (
        <svg viewBox="0 0 360 280" className="h-full w-full" fill="none" aria-hidden="true">
          {[40, 100, 160, 220, 280, 320].map((x) => (
            <line key={x} x1={x} y1="24" x2={x} y2="256" stroke="rgba(242,244,240,0.08)" />
          ))}
          {[40, 100, 160, 220].map((y) => (
            <line key={y} x1="24" y1={y} x2="336" y2={y} stroke="rgba(242,244,240,0.08)" />
          ))}
          <rect x="40" y="40" width="180" height="120" stroke="#F2F4F0" strokeOpacity="0.45" />
          <rect x="100" y="100" width="180" height="120" stroke="#C6FF00" strokeWidth="1.4" />
          <line x1="40" y1="26" x2="220" y2="26" stroke="#C6FF00" strokeOpacity="0.7" />
          <text x="115" y="21" fill="#C6FF00" fontFamily="JetBrains Mono" fontSize="9">8PT GRID SYSTEM</text>
          <rect x="116" y="120" width="64" height="10" fill="rgba(198,255,0,0.85)" />
          <rect x="116" y="140" width="140" height="6" fill="rgba(242,244,240,0.22)" />
          <rect x="116" y="154" width="108" height="6" fill="rgba(242,244,240,0.14)" />
        </svg>
      );

    case 'frontend-dev':
      return (
        <svg viewBox="0 0 360 280" className="h-full w-full" fill="none" aria-hidden="true">
          {/* Desktop viewport */}
          <rect x="30" y="34" width="230" height="162" stroke="rgba(242,244,240,0.35)" />
          <line x1="30" y1="56" x2="260" y2="56" stroke="rgba(242,244,240,0.2)" />
          <circle cx="44" cy="45" r="2.5" fill="#C6FF00" />
          <circle cx="54" cy="45" r="2.5" fill="rgba(242,244,240,0.3)" />
          <rect x="46" y="72" width="90" height="104" stroke="rgba(242,244,240,0.18)" />
          <rect x="148" y="72" width="96" height="46" stroke="rgba(242,244,240,0.18)" />
          <rect x="148" y="130" width="96" height="46" stroke="rgba(242,244,240,0.18)" />
          {/* Mobile viewport overlapping */}
          <rect x="234" y="96" width="94" height="154" fill="#0C0D10" stroke="#C6FF00" strokeWidth="1.4" />
          <rect x="246" y="114" width="70" height="36" stroke="rgba(198,255,0,0.45)" />
          <rect x="246" y="160" width="70" height="18" fill="rgba(242,244,240,0.12)" />
          <rect x="246" y="186" width="52" height="10" fill="rgba(242,244,240,0.08)" />
          <text x="246" y="236" fill="#C6FF00" fontFamily="JetBrains Mono" fontSize="8">390PX → 1440PX</text>
        </svg>
      );

    case 'creative-dev':
      return (
        <svg viewBox="0 0 360 280" className="h-full w-full" fill="none" aria-hidden="true">
          <line x1="40" y1="230" x2="320" y2="230" stroke="rgba(242,244,240,0.18)" />
          <line x1="40" y1="40" x2="40" y2="230" stroke="rgba(242,244,240,0.18)" />
          <path
            d="M40 230 C 120 230, 140 50, 320 50"
            stroke="#C6FF00"
            strokeWidth="2"
          />
          <line x1="40" y1="230" x2="120" y2="230" stroke="rgba(198,255,0,0.4)" strokeDasharray="3 3" />
          <line x1="320" y1="50" x2="140" y2="50" stroke="rgba(198,255,0,0.4)" strokeDasharray="3 3" />
          <circle cx="120" cy="230" r="4" fill="#060708" stroke="#C6FF00" strokeWidth="1.5" />
          <circle cx="140" cy="50" r="4" fill="#060708" stroke="#C6FF00" strokeWidth="1.5" />
          <circle cx="180" cy="140" r="5" fill="#C6FF00" />
          <text x="150" y="216" fill="#F2F4F0" fontFamily="JetBrains Mono" fontSize="9">
            cubic-bezier(0.22, 1, 0.36, 1)
          </text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 360 280" className="h-full w-full" fill="none" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(0, ${i * 52})`}>
              <rect
                x="44"
                y="34"
                width="272"
                height="36"
                stroke={i === 0 ? '#C6FF00' : 'rgba(242,244,240,0.22)'}
                strokeWidth={i === 0 ? 1.4 : 1}
              />
              <text
                x="60"
                y="56"
                fill={i === 0 ? '#C6FF00' : '#9CA29B'}
                fontFamily="JetBrains Mono"
                fontSize="9"
                letterSpacing="1.4"
              >
                {['01 REQUIREMENTS', '02 ARCHITECTURE', '03 IMPLEMENTATION', '04 VERIFICATION'][i]}
              </text>
            </g>
          ))}
        </svg>
      );
  }
};

export const WhatIDoSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(DISCIPLINES[0].id);
  const active = DISCIPLINES.find((d) => d.id === activeId) ?? DISCIPLINES[0];

  return (
    <section
      id="disciplines"
      aria-labelledby="disciplines-heading"
      className="relative border-b border-[rgba(242,244,240,0.08)] bg-[#090A0C] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div id="disciplines-heading">
          <SectionHeader
            index="03"
            eyebrow="WHAT I DO"
            title="Five disciplines. One cohesive vision."
            description="Atuação integrada entre pensamento de produto, direção visual e desenvolvimento de interfaces digitais."
          />
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Index List */}
          <div className="divide-y divide-[rgba(242,244,240,0.09)] border-y border-[rgba(242,244,240,0.09)] lg:col-span-7">
            {DISCIPLINES.map((item) => {
              const isSelected = item.id === activeId;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    onMouseEnter={() => setActiveId(item.id)}
                    aria-expanded={isSelected}
                    className={`group flex w-full flex-col gap-3 py-6 text-left transition-colors sm:py-7 ${
                      isSelected ? 'text-[#F2F4F0]' : 'text-[#9CA29B] hover:text-[#F2F4F0]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span
                          className={`font-mono text-xs tracking-[0.16em] transition-colors ${
                            isSelected ? 'text-[#C6FF00]' : 'text-[#666C66]'
                          }`}
                        >
                          {item.number}
                        </span>
                        <h3 className="font-display text-2xl font-medium tracking-tight sm:text-3xl">
                          {item.title}
                        </h3>
                      </div>

                      <ArrowUpRight
                        className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                          isSelected
                            ? 'translate-x-0.5 -translate-y-0.5 text-[#C6FF00]'
                            : 'text-[#666C66] group-hover:text-[#F2F4F0]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden pl-0 sm:pl-11"
                        >
                          <p className="pt-2 text-sm leading-relaxed text-[#9CA29B] sm:text-base">
                            {item.description}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {item.keywords.map((kw) => (
                              <span
                                key={kw}
                                className="border border-[rgba(242,244,240,0.12)] bg-[#060708] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#C5CBC4]"
                              >
                                {kw}
                              </span>
                            ))}
                          </div>

                          {/* Mobile/Tablet inline visual artifact */}
                          <div className="mt-6 border border-[rgba(242,244,240,0.08)] bg-[#060708] p-4 lg:hidden">
                            <div className="h-44 w-full">
                              <DisciplineGraphic id={item.id} />
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Desktop Sticky Visual Stage */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="corner-ticks sticky top-28 flex min-h-[460px] flex-col justify-between border border-[rgba(242,244,240,0.1)] bg-[#060708] p-8">
              <div className="flex items-center justify-between border-b border-[rgba(242,244,240,0.08)] pb-4">
                <span className="type-mono-label text-[#C6FF00]">
                  DISCIPLINE // {active.number}
                </span>
                <span className="type-mono-label text-[#666C66]">INTERACTIVE SPEC</span>
              </div>

              <div className="my-6 flex h-64 items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full"
                  >
                    <DisciplineGraphic id={active.id} />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="border-t border-[rgba(242,244,240,0.08)] pt-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9CA29B]">
                  {active.visualCaption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
