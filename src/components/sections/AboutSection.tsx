import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../ui/SectionHeader';
import { usePortfolio } from '../../context/PortfolioContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const AboutSection: React.FC = () => {
  const { data } = usePortfolio();
  const reduced = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-b border-[rgba(242,244,240,0.08)] bg-[#060708] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div id="about-heading">
          <SectionHeader
            index="02"
            eyebrow="ABOUT ME"
            title="More than design. A way of thinking."
            align="left"
          />
        </div>

        {/* Asymmetric Editorial Spread */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Narrative Column */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-7">
            <div className="space-y-6 text-base leading-[1.8] text-[#C5CBC4] sm:text-lg lg:text-[1.18rem]">
              <p>
                Minha trajetória nasceu do encontro entre criatividade e tecnologia. Minha
                formação em design me ensinou a observar, estruturar e comunicar visualmente.
                Minha formação técnica ampliou minha visão sobre desenvolvimento e sistemas.
                Atualmente, aprofundo essa conexão através da Engenharia de Software.
              </p>
              <p className="text-[#9CA29B]">
                Acredito que bons produtos digitais não começam apenas pela interface.
                Começam pela compreensão do problema, pelo pensamento estratégico e pela
                construção de experiências que façam sentido para as pessoas.
              </p>
            </div>

            {/* 3 Universes Structural Tri-Bar */}
            <div className="grid grid-cols-1 gap-px border border-[rgba(242,244,240,0.09)] bg-[rgba(242,244,240,0.09)] sm:grid-cols-3">
              {[
                {
                  index: 'A',
                  title: 'Design',
                  detail: 'Formação em Design Gráfico e Digital — forma, hierarquia e intenção.',
                },
                {
                  index: 'B',
                  title: 'Tecnologia',
                  detail: 'Formação técnica em Desenvolvimento de Sistemas — lógica e código.',
                },
                {
                  index: 'C',
                  title: 'Engenharia',
                  detail: 'Pós-graduação em Engenharia de Software (PUC Minas) — arquitetura e rigor.',
                },
              ].map((pillar) => (
                <div key={pillar.title} className="bg-[#0C0D10] p-5 sm:p-6">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-display text-base font-medium text-[#F2F4F0]">
                      {pillar.title}
                    </span>
                    <span className="font-mono text-[11px] text-[#C6FF00]">{pillar.index}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#9CA29B]">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Editorial Portrait / Architectural Plate (Never invents human photography) */}
          <div className="lg:col-span-5">
            <div className="corner-ticks relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden border border-[rgba(242,244,240,0.1)] bg-[#0C0D10]">
              {data.config.photoUrl ? (
                <>
                  <img
                    src={data.config.photoUrl}
                    alt={`Fotografia profissional de ${data.config.fullName}`}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale contrast-110 transition-all duration-700 hover:grayscale-0"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#060708]/90 via-[#060708]/40 to-transparent px-5 py-4">
                    <span className="type-mono-label text-[#F2F4F0]">{data.config.fullName}</span>
                    <span className="type-mono-label text-[#C6FF00]">{data.config.location}</span>
                  </div>
                </>
              ) : (
                <div className="relative flex h-full flex-col justify-between p-6 sm:p-8 bg-dot-matrix">
                  <div className="flex items-center justify-between border-b border-[rgba(242,244,240,0.08)] pb-4">
                    <span className="type-mono-label text-[#9CA29B]">EDITORIAL PLATE</span>
                    <span className="type-mono-label text-[#C6FF00]">H.I.S // BR</span>
                  </div>

                  {/* Abstract architectural intersection diagram */}
                  <div className="my-auto flex items-center justify-center py-8">
                    <svg
                      viewBox="0 0 280 280"
                      className="h-56 w-56 sm:h-64 sm:w-64"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle
                        cx="140"
                        cy="106"
                        r="68"
                        stroke="rgba(242,244,240,0.22)"
                        strokeWidth="1"
                      />
                      <circle
                        cx="104"
                        cy="168"
                        r="68"
                        stroke="rgba(242,244,240,0.22)"
                        strokeWidth="1"
                      />
                      <circle
                        cx="176"
                        cy="168"
                        r="68"
                        stroke="#C6FF00"
                        strokeOpacity="0.65"
                        strokeWidth="1"
                      />
                      <circle cx="140" cy="147" r="4" fill="#C6FF00" />
                      <text
                        x="140"
                        y="26"
                        textAnchor="middle"
                        fill="#9CA29B"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="9"
                        letterSpacing="1.6"
                      >
                        DESIGN
                      </text>
                      <text
                        x="42"
                        y="256"
                        textAnchor="middle"
                        fill="#9CA29B"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="9"
                        letterSpacing="1.6"
                      >
                        TECNOLOGIA
                      </text>
                      <text
                        x="232"
                        y="256"
                        textAnchor="middle"
                        fill="#C6FF00"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="9"
                        letterSpacing="1.6"
                      >
                        ENGENHARIA
                      </text>
                    </svg>
                  </div>

                  <div className="border-t border-[rgba(242,244,240,0.08)] pt-4">
                    <p className="font-display text-lg font-medium text-[#F2F4F0]">
                      {data.config.fullName}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#666C66]">
                      Composição pronta para retrato editorial real via Studio.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Visual Academic Trajectory Timeline */}
        <div className="mt-20 border-t border-[rgba(242,244,240,0.09)] pt-14 sm:mt-24">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <span className="type-mono-label text-[#C6FF00]">TRAJETÓRIA DE FORMAÇÃO</span>
            <span className="type-mono-label text-[#666C66]">
              TECNOLOGIA → DESIGN → ENGENHARIA
            </span>
          </div>

          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-0">
            {/* Horizontal connecting hairline on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[11px] right-0 left-0 hidden h-[1px] bg-[rgba(242,244,240,0.12)] lg:block"
            />

            {data.education.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={reduced ? undefined : { opacity: 0, y: 20 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="relative flex flex-col gap-4 border-l border-[rgba(242,244,240,0.12)] pl-6 lg:border-l-0 lg:pr-10 lg:pl-0"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`relative z-10 flex h-6 w-6 items-center justify-center border ${
                      item.status === 'Em andamento'
                        ? 'border-[#C6FF00] bg-[#060708]'
                        : 'border-[rgba(242,244,240,0.28)] bg-[#0C0D10]'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 ${
                        item.status === 'Em andamento' ? 'bg-[#C6FF00]' : 'bg-[#F2F4F0]'
                      }`}
                    />
                  </span>
                  <span className="type-mono-label text-[#9CA29B]">
                    0{idx + 1} · {item.level}
                  </span>
                  {item.status === 'Em andamento' && (
                    <span className="border border-[rgba(198,255,0,0.4)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#C6FF00]">
                      Em andamento
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-display text-xl font-medium text-[#F2F4F0] sm:text-2xl">
                    {item.title}
                  </h3>
                  {item.institution && (
                    <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-[#C6FF00]">
                      {item.institution}
                    </p>
                  )}
                </div>

                <p className="text-sm leading-relaxed text-[#9CA29B]">{item.summary}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
