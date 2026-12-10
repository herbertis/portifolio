import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../ui/SectionHeader';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const CURIOSITY_PILLARS = [
  {
    index: 'A',
    title: 'Observação & Referências',
    text: 'Boas decisões visuais raramente nascem isoladas na tela. Elas vêm de observar arquitetura, design industrial, editoriais, sinalização e o modo como pessoas interagem com objetos reais.',
  },
  {
    index: 'B',
    title: 'Curiosidade Tecnológica',
    text: 'Interesse constante por entender como sistemas funcionam por baixo da superfície — de detalhes tipográficos e movimento até requisitos e arquitetura de software.',
  },
  {
    index: 'C',
    title: 'Experimentação Intencional',
    text: 'Testar conceitos, prototipar ideias rapidamente e explorar novas linguagens digitais como forma prática de aprender e refinar o olhar crítico.',
  },
  {
    index: 'D',
    title: 'Aprendizado Contínuo',
    text: 'A convergência entre design e engenharia exige estudo permanente. Cada projeto, estudo ou linha de código amplia o repertório para o próximo desafio.',
  },
];

export const BeyondScreenSection: React.FC = () => {
  const reduced = useReducedMotion();

  return (
    <section
      id="beyond"
      aria-labelledby="beyond-heading"
      className="relative border-b border-[rgba(242,244,240,0.08)] bg-[#060708] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div id="beyond-heading">
          <SectionHeader
            index="08"
            eyebrow="BEYOND THE SCREEN"
            title="Curiosity feeds craft."
            description="O trabalho criativo também nasce da observação, das referências, do estudo constante e da disposição para experimentar."
          />
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Editorial Lead Quote */}
          <div className="flex flex-col justify-between border border-[rgba(242,244,240,0.09)] bg-[#0C0D10] p-8 sm:p-10 lg:col-span-5">
            <span className="type-mono-label text-[#C6FF00]">PERSPECTIVE // NOTE</span>
            <blockquote className="my-10 font-display text-2xl leading-snug font-normal tracking-tight text-[#F2F4F0] sm:text-3xl">
              &ldquo;Observar com atenção muda a forma como você projeta. Estudar com método muda a forma como você constrói.&rdquo;
            </blockquote>
            <div className="flex items-center justify-between border-t border-[rgba(242,244,240,0.08)] pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#666C66]">
              <span>DESIGN · ENGENHARIA · REPERTÓRIO</span>
              <span>BR</span>
            </div>
          </div>

          {/* 2x2 Asymmetric Editorial Notes */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {CURIOSITY_PILLARS.map((item, idx) => (
              <motion.article
                key={item.index}
                initial={reduced ? undefined : { opacity: 0, y: 18 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="flex flex-col justify-between border-t border-[rgba(242,244,240,0.14)] pt-6"
              >
                <div>
                  <span className="font-mono text-xs text-[#C6FF00]">{item.index} //</span>
                  <h3 className="mt-2 font-display text-xl font-medium text-[#F2F4F0]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9CA29B]">
                    {item.text}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
