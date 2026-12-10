import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { HeroField } from './HeroField';
import { MagneticButton } from '../ui/MagneticButton';
import { usePortfolio } from '../../context/PortfolioContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const HeroSection: React.FC = () => {
  const { data } = usePortfolio();
  const rootRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 34,
        opacity: 0,
        duration: 0.9,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, rootRef);
    return () => ctx.revert();
  }, [reduced]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={rootRef}
      aria-label="Introdução — Herbert Ishimura"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden border-b border-[rgba(242,244,240,0.08)] bg-[#060708] bg-architectural-grid pt-24 pb-10 sm:pt-28 sm:pb-12"
    >
      <HeroField />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 sm:px-8 lg:px-12">
        {/* Top Metadata Strip */}
        <div className="hero-stagger flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(242,244,240,0.08)] pb-5">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="type-mono-label text-[#C6FF00]">01 // IDENTITY</span>
            <span className="type-mono-label text-[#F2F4F0]">HERBERT ISHIMURA</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="inline-flex items-center gap-1.5 type-mono-label text-[#9CA29B]">
              <MapPin className="h-3.5 w-3.5 text-[#C6FF00]" aria-hidden="true" />
              {data.config.location}
            </span>

            {/* Availability strictly displayed only when explicitly enabled */}
            {data.config.availability.enabled && (
              <span className="inline-flex items-center gap-2 border border-[rgba(198,255,0,0.35)] bg-[rgba(198,255,0,0.06)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C6FF00]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF00]" aria-hidden="true" />
                {data.config.availability.label}
              </span>
            )}
          </div>
        </div>

        {/* Center Monumental Editorial Composition */}
        <div className="my-auto py-12 sm:py-16 lg:py-20">
          <p className="hero-stagger mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9CA29B] sm:mb-7">
            Digital Designer · Product Designer · UI/UX · Front-end · Software Engineering
          </p>

          <h1 className="type-hero max-w-6xl text-[#F2F4F0]">
            <span className="hero-stagger block">Digital experiences.</span>
            <span className="hero-stagger block text-[#9CA29B]">Designed with purpose.</span>
            <span className="hero-stagger block">
              Built with{' '}
              <span className="relative inline-block text-[#F2F4F0]">
                technology
                <span className="text-[#C6FF00]">.</span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-[2px] w-full bg-gradient-to-r from-[#C6FF00] via-[#C6FF00]/60 to-transparent"
                />
              </span>
            </span>
          </h1>

          {/* Asymmetric lower editorial split */}
          <div className="hero-stagger mt-10 grid grid-cols-1 gap-8 border-t border-[rgba(242,244,240,0.08)] pt-8 lg:mt-14 lg:grid-cols-12 lg:items-end">
            <p className="max-w-xl text-base leading-relaxed text-[#9CA29B] sm:text-lg lg:col-span-6">
              Transformo ideias em experiências digitais, conectando design, tecnologia e pensamento de produto.
            </p>

            <div className="flex flex-wrap items-center gap-4 lg:col-span-6 lg:justify-end">
              <MagneticButton
                variant="primary"
                onClick={() => scrollTo('work')}
                cursorLabel="EXPLORE"
              >
                <span>Explore my work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                variant="secondary"
                onClick={() => scrollTo('contact')}
                cursorLabel="TALK"
              >
                <span>Let&apos;s talk</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Bottom Registration & Scroll Indicator */}
        <div className="hero-stagger flex items-center justify-between pt-4">
          <div className="hidden items-center gap-6 sm:flex">
            <span className="type-mono-label text-[#666C66]">
              01 — DESIGN GRÁFICO &amp; DIGITAL
            </span>
            <span className="type-mono-label text-[#666C66]">
              02 — DESENVOLVIMENTO DE SISTEMAS
            </span>
            <span className="type-mono-label text-[#666C66]">
              03 — ENGENHARIA DE SOFTWARE
            </span>
          </div>

          <button
            type="button"
            onClick={() => scrollTo('about')}
            className="group ml-auto flex items-center gap-3 type-mono-label text-[#9CA29B] transition-colors hover:text-[#C6FF00]"
            aria-label="Rolar para a seção Sobre mim"
          >
            <span>Scroll to explore</span>
            <span className="relative flex h-8 w-5 items-start justify-center border border-[rgba(242,244,240,0.22)] p-1 transition-colors group-hover:border-[#C6FF00]">
              <span className="h-2 w-[2px] animate-bounce bg-[#C6FF00]" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
