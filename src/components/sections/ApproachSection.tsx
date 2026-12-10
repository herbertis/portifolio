import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeader } from '../ui/SectionHeader';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    number: '01',
    title: 'Understand',
    summary: 'Compreender o problema e o contexto.',
    detail:
      'Antes de desenhar qualquer tela, investigo objetivos reais, restrições técnicas, necessidades das pessoas e o problema central que precisa ser resolvido.',
  },
  {
    number: '02',
    title: 'Think',
    summary: 'Estruturar a estratégia e as possibilidades.',
    detail:
      'Organizo arquitetura de informação, fluxos essenciais e hipóteses de solução — equilibrando clareza de produto, viabilidade técnica e experiência.',
  },
  {
    number: '03',
    title: 'Design',
    summary: 'Construir experiências, interfaces e soluções.',
    detail:
      'Defino linguagem visual, hierarquia tipográfica, microinterações e sistemas de componentes consistentes com foco em legibilidade e personalidade.',
  },
  {
    number: '04',
    title: 'Build',
    summary: 'Transformar ideias em produtos funcionais.',
    detail:
      'Levo a concepção ao código responsivo, acessível e performático, cuidando dos detalhes que conectam intenção visual e execução real.',
  },
];

export const ApproachSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStage, setActiveStage] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.approach-stage');
      cards.forEach((card, idx) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => setActiveStage(idx),
          onEnterBack: () => setActiveStage(idx),
        });

        gsap.from(card, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="approach"
      ref={sectionRef}
      aria-labelledby="approach-heading"
      className="relative border-b border-[rgba(242,244,240,0.08)] bg-[#090A0C] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div id="approach-heading">
          <SectionHeader
            index="07"
            eyebrow="MY APPROACH"
            title="Design is not decoration. It's problem solving."
            align="left"
          />
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Progress & Evolving Schematic (Desktop) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 border border-[rgba(242,244,240,0.1)] bg-[#060708] p-8">
              <div className="mb-6 flex items-center justify-between border-b border-[rgba(242,244,240,0.08)] pb-4">
                <span className="type-mono-label text-[#C6FF00]">
                  STAGE {STAGES[activeStage].number} / 04
                </span>
                <span className="type-mono-label text-[#9CA29B]">
                  {STAGES[activeStage].title}
                </span>
              </div>

              {/* Dynamic geometric progression schematic */}
              <svg viewBox="0 0 320 260" className="my-4 h-60 w-full" fill="none" aria-hidden="true">
                {/* Base coordinate circle */}
                <circle cx="160" cy="130" r="96" stroke="rgba(242,244,240,0.08)" />
                {/* Stage 0: Scattered problem nodes */}
                <g opacity={activeStage >= 0 ? 1 : 0.2}>
                  <circle cx="96" cy="86" r="4" fill={activeStage === 0 ? '#C6FF00' : '#F2F4F0'} />
                  <circle cx="224" cy="94" r="4" fill={activeStage === 0 ? '#C6FF00' : '#F2F4F0'} />
                  <circle cx="110" cy="178" r="4" fill={activeStage === 0 ? '#C6FF00' : '#F2F4F0'} />
                  <circle cx="218" cy="174" r="4" fill={activeStage === 0 ? '#C6FF00' : '#F2F4F0'} />
                </g>
                {/* Stage 1: Strategic connections */}
                <g
                  opacity={activeStage >= 1 ? 1 : 0.12}
                  style={{ transition: 'opacity 0.4s ease' }}
                >
                  <line x1="96" y1="86" x2="224" y2="94" stroke={activeStage === 1 ? '#C6FF00' : 'rgba(242,244,240,0.35)'} />
                  <line x1="224" y1="94" x2="218" y2="174" stroke={activeStage === 1 ? '#C6FF00' : 'rgba(242,244,240,0.35)'} />
                  <line x1="218" y1="174" x2="110" y2="178" stroke={activeStage === 1 ? '#C6FF00' : 'rgba(242,244,240,0.35)'} />
                  <line x1="110" y1="178" x2="96" y2="86" stroke={activeStage === 1 ? '#C6FF00' : 'rgba(242,244,240,0.35)'} />
                </g>
                {/* Stage 2: Precision interface frame */}
                <g
                  opacity={activeStage >= 2 ? 1 : 0.08}
                  style={{ transition: 'opacity 0.4s ease' }}
                >
                  <rect
                    x="86"
                    y="76"
                    width="148"
                    height="108"
                    stroke={activeStage === 2 ? '#C6FF00' : 'rgba(242,244,240,0.45)'}
                    strokeWidth="1.2"
                  />
                  <line x1="86" y1="104" x2="234" y2="104" stroke="rgba(242,244,240,0.22)" />
                </g>
                {/* Stage 3: Built functional core */}
                <g
                  opacity={activeStage >= 3 ? 1 : 0.05}
                  style={{ transition: 'opacity 0.4s ease' }}
                >
                  <rect
                    x="120"
                    y="116"
                    width="80"
                    height="48"
                    fill="rgba(198,255,0,0.14)"
                    stroke="#C6FF00"
                    strokeWidth="1.5"
                  />
                  <circle cx="160" cy="140" r="5" fill="#C6FF00" />
                </g>
              </svg>

              {/* Progress indicator rail */}
              <div className="mt-6 grid grid-cols-4 gap-2">
                {STAGES.map((s, idx) => (
                  <button
                    key={s.number}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    className="group text-left"
                  >
                    <div
                      className={`h-[2px] w-full transition-colors ${
                        idx <= activeStage ? 'bg-[#C6FF00]' : 'bg-[rgba(242,244,240,0.14)]'
                      }`}
                    />
                    <span
                      className={`mt-2 block font-mono text-[10px] uppercase tracking-[0.12em] ${
                        idx === activeStage ? 'text-[#C6FF00]' : 'text-[#666C66]'
                      }`}
                    >
                      {s.number}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4 Scroll-Triggered Progressive Stages */}
          <div className="space-y-8 lg:col-span-7">
            {STAGES.map((stage, idx) => {
              const isCurrent = idx === activeStage;
              return (
                <article
                  key={stage.number}
                  onMouseEnter={() => setActiveStage(idx)}
                  className={`approach-stage border p-7 transition-colors duration-300 sm:p-10 ${
                    isCurrent
                      ? 'border-[rgba(198,255,0,0.45)] bg-[#060708]'
                      : 'border-[rgba(242,244,240,0.09)] bg-[#0C0D10]/70 hover:border-[rgba(242,244,240,0.2)]'
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      className={`font-mono text-xs tracking-[0.18em] ${
                        isCurrent ? 'text-[#C6FF00]' : 'text-[#666C66]'
                      }`}
                    >
                      {stage.number} — {stage.title.toUpperCase()}
                    </span>
                    <span
                      className={`h-2 w-2 transition-colors ${
                        isCurrent ? 'bg-[#C6FF00]' : 'bg-[rgba(242,244,240,0.15)]'
                      }`}
                    />
                  </div>

                  <h3 className="font-display text-2xl font-medium text-[#F2F4F0] sm:text-3xl">
                    {stage.summary}
                  </h3>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#9CA29B] sm:text-base">
                    {stage.detail}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
