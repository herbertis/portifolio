import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Layers,
  Grid,
  Compass,
  Code2,
  Palette,
  Braces,
  FileCode2,
  Atom,
  Smartphone,
  Sparkles,
  Cpu,
  Activity,
  Github,
  GitBranch,
  Workflow,
  ClipboardCheck,
  ShieldCheck,
  Figma,
} from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { usePortfolio } from '../../context/PortfolioContext';
import type { FamiliarityLevel, ToolCategoryId } from '../../types/portfolio';

const CATEGORIES: { id: 'all' | ToolCategoryId; label: string; code: string }[] = [
  { id: 'all', label: 'All Ecosystem', code: '00' },
  { id: 'design-product', label: 'Design & Product', code: '01' },
  { id: 'development', label: 'Development', code: '02' },
  { id: 'ai-creative', label: 'AI & Creative Tools', code: '03' },
  { id: 'engineering-workflow', label: 'Engineering & Workflow', code: '04' },
];

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  figma: Figma,
  layers: Layers,
  grid: Grid,
  compass: Compass,
  code: Code2,
  palette: Palette,
  braces: Braces,
  filecode: FileCode2,
  atom: Atom,
  smartphone: Smartphone,
  sparkles: Sparkles,
  cpu: Cpu,
  activity: Activity,
  github: Github,
  gitbranch: GitBranch,
  workflow: Workflow,
  clipboard: ClipboardCheck,
  shield: ShieldCheck,
};

function familiarityBars(level: FamiliarityLevel): number {
  switch (level) {
    case 'Uso contínuo':
      return 3;
    case 'Prática ativa':
      return 2;
    case 'Em aprofundamento':
      return 1;
  }
}

export const ToolsSection: React.FC = () => {
  const { data } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState<'all' | ToolCategoryId>('all');

  const visibleTools =
    selectedCategory === 'all'
      ? data.tools
      : data.tools.filter((t) => t.category === selectedCategory);

  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className="relative border-b border-[rgba(242,244,240,0.08)] bg-[#090A0C] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div id="tools-heading">
          <SectionHeader
            index="05"
            eyebrow="TOOLS & TECHNOLOGIES"
            title="An ecosystem built for real execution."
            description="Ferramentas, linguagens e práticas utilizadas no meu dia a dia, organizadas por área e nível real de familiaridade."
          />
        </div>

        {/* Category Tabs + Familiarity Legend */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-y border-[rgba(242,244,240,0.09)] py-4 xl:flex-row xl:items-center">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Categorias de ferramentas">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.13em] transition-colors ${
                    active
                      ? 'border-[#C6FF00] bg-[rgba(198,255,0,0.1)] text-[#C6FF00]'
                      : 'border-[rgba(242,244,240,0.1)] bg-[#060708] text-[#9CA29B] hover:border-[rgba(242,244,240,0.28)] hover:text-[#F2F4F0]'
                  }`}
                >
                  <span className="mr-2 opacity-60">{cat.code}</span>
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Transparent familiarity legend */}
          <div className="flex flex-wrap items-center gap-5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#666C66]">
            <span className="inline-flex items-center gap-2">
              <span className="flex gap-0.5">
                <span className="h-2.5 w-1 bg-[#C6FF00]" />
                <span className="h-2.5 w-1 bg-[#C6FF00]" />
                <span className="h-2.5 w-1 bg-[#C6FF00]" />
              </span>
              Uso contínuo
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="flex gap-0.5">
                <span className="h-2.5 w-1 bg-[#C6FF00]" />
                <span className="h-2.5 w-1 bg-[#C6FF00]" />
                <span className="h-2.5 w-1 bg-[rgba(242,244,240,0.18)]" />
              </span>
              Prática ativa
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="flex gap-0.5">
                <span className="h-2.5 w-1 bg-[#C6FF00]" />
                <span className="h-2.5 w-1 bg-[rgba(242,244,240,0.18)]" />
                <span className="h-2.5 w-1 bg-[rgba(242,244,240,0.18)]" />
              </span>
              Em aprofundamento
            </span>
          </div>
        </div>

        {/* Technical Hairline Matrix */}
        <div className="grid grid-cols-1 gap-px border border-[rgba(242,244,240,0.09)] bg-[rgba(242,244,240,0.09)] sm:grid-cols-2 lg:grid-cols-3">
          {visibleTools.map((tool) => {
            const Icon = ICON_MAP[tool.iconKey] ?? Code2;
            const bars = familiarityBars(tool.familiarity);
            const catMeta = CATEGORIES.find((c) => c.id === tool.category);

            return (
              <motion.div
                key={tool.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="group flex flex-col justify-between bg-[#060708] p-6 transition-colors duration-200 hover:bg-[#0D0F13]"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center border border-[rgba(242,244,240,0.12)] bg-[#0C0D10] text-[#F2F4F0] transition-colors group-hover:border-[#C6FF00] group-hover:text-[#C6FF00]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#666C66]">
                      {catMeta?.label}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-medium text-[#F2F4F0]">
                    {tool.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#9CA29B]">
                    {tool.note}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[rgba(242,244,240,0.07)] pt-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#9CA29B]">
                    {tool.familiarity}
                  </span>
                  <div
                    className="flex items-center gap-1"
                    aria-label={`Nível de familiaridade: ${tool.familiarity}`}
                  >
                    {[1, 2, 3].map((idx) => (
                      <span
                        key={idx}
                        className={`h-3 w-1.5 transition-colors ${
                          idx <= bars ? 'bg-[#C6FF00]' : 'bg-[rgba(242,244,240,0.14)]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
