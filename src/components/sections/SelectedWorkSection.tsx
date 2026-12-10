import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  GitBranch,
  RefreshCw,
  BookOpen,
  Star,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { ProjectArtwork } from '../portfolio/ProjectArtwork';
import { usePortfolio } from '../../context/PortfolioContext';
import { fetchPublicGitHubRepos } from '../../services/github';
import type { GitHubRepo, ProjectCategory, ProjectStatus } from '../../types/portfolio';

const FILTERS: Array<'All' | ProjectCategory> = [
  'All',
  'Product Design',
  'UI UX',
  'Development',
  'Experiments',
];

function statusStyle(status: ProjectStatus): string {
  switch (status) {
    case 'Publicado':
      return 'border-[rgba(198,255,0,0.45)] bg-[rgba(198,255,0,0.08)] text-[#C6FF00]';
    case 'Em desenvolvimento':
      return 'border-[rgba(242,244,240,0.28)] bg-[rgba(242,244,240,0.06)] text-[#F2F4F0]';
    default:
      return 'border-[rgba(242,244,240,0.14)] bg-transparent text-[#9CA29B]';
  }
}

export const SelectedWorkSection: React.FC = () => {
  const { data, updateConfig } = usePortfolio();
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');
  const [ghUsernameInput, setGhUsernameInput] = useState(data.config.githubUsername);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [ghLoading, setGhLoading] = useState(false);
  const [ghError, setGhError] = useState<string | null>(null);
  const [showOnlyPinnedRepos, setShowOnlyPinnedRepos] = useState(false);

  const loadGitHub = useCallback(
    async (username: string, force = false) => {
      setGhLoading(true);
      setGhError(null);
      const result = await fetchPublicGitHubRepos(username, force);
      setRepos(result.repos);
      setGhError(result.error);
      setGhLoading(false);
    },
    []
  );

  useEffect(() => {
    setGhUsernameInput(data.config.githubUsername);
    loadGitHub(data.config.githubUsername);
  }, [data.config.githubUsername, loadGitHub]);

  const filteredProjects =
    activeFilter === 'All'
      ? data.projects
      : data.projects.filter((p) => p.categories.includes(activeFilter));

  const visibleRepos = showOnlyPinnedRepos && data.config.featuredGithubRepos.length > 0
    ? repos.filter((r) => data.config.featuredGithubRepos.includes(r.name))
    : repos.slice(0, 6);

  const handleUsernameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = ghUsernameInput.trim();
    if (!cleaned) return;
    updateConfig({
      githubUsername: cleaned,
      contact: {
        ...data.config.contact,
        githubUrl: `https://github.com/${cleaned}`,
      },
    });
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative border-b border-[rgba(242,244,240,0.08)] bg-[#060708] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div id="work-heading">
          <SectionHeader
            index="04"
            eyebrow="SELECTED WORK / PORTFOLIO"
            title="Concepts, studies & digital products."
            description="Seleção transparente de estudos conceituais, projetos em desenvolvimento, experiências no Lovable e repositórios reais do GitHub."
          />
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filtrar projetos por área"
          className="mb-12 flex flex-wrap items-center gap-2 border-y border-[rgba(242,244,240,0.09)] py-4 sm:gap-3"
        >
          {FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveFilter(filter)}
                className={`relative px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? 'text-[#060708]'
                    : 'text-[#9CA29B] hover:text-[#F2F4F0]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="portfolio-filter-bg"
                    className="absolute inset-0 bg-[#C6FF00]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}

          <span className="ml-auto hidden font-mono text-[11px] uppercase tracking-[0.12em] text-[#666C66] md:inline">
            {String(filteredProjects.length).padStart(2, '0')} PROJETOS LISTADOS
          </span>
        </div>

        {/* Asymmetric Editorial Gallery */}
        <div className="space-y-12 lg:space-y-16">
          {filteredProjects.map((project, idx) => {
            const isHeroFeature = idx === 0;
            const isReversed = idx % 2 === 0 && !isHeroFeature;

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="group grid grid-cols-1 border border-[rgba(242,244,240,0.09)] bg-[#0C0D10] transition-colors duration-300 hover:border-[rgba(198,255,0,0.35)] lg:grid-cols-12"
              >
                {/* Visual Surface */}
                <Link
                  to={`/work/${project.slug}`}
                  data-cursor="CASE"
                  className={`relative block overflow-hidden ${
                    isHeroFeature
                      ? 'aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[440px]'
                      : isReversed
                        ? 'aspect-[16/10] lg:order-2 lg:col-span-7 lg:aspect-auto lg:min-h-[380px]'
                        : 'aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[380px]'
                  }`}
                >
                  <ProjectArtwork
                    variant={project.artworkVariant}
                    title={project.title}
                    coverImageUrl={project.coverImageUrl}
                    status={project.status}
                  />
                </Link>

                {/* Editorial Spec Column */}
                <div
                  className={`flex flex-col justify-between p-6 sm:p-8 lg:p-10 ${
                    isReversed ? 'lg:order-1 lg:col-span-5' : 'lg:col-span-5'
                  }`}
                >
                  <div>
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[#666C66]">
                        {String(idx + 1).padStart(2, '0')} // {project.categories.join(' · ')}
                      </span>
                      <div className="flex items-center gap-2">
                        {project.source === 'lovable' && (
                          <span className="inline-flex items-center gap-1 border border-[rgba(242,244,240,0.18)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#F2F4F0]">
                            <Sparkles className="h-3 w-3 text-[#C6FF00]" aria-hidden="true" />
                            Lovable
                          </span>
                        )}
                        <span
                          className={`border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${statusStyle(project.status)}`}
                        >
                          {project.status}
                        </span>
                      </div>
                    </div>

                    <Link to={`/work/${project.slug}`} className="block">
                      <h3 className="font-display text-2xl font-medium tracking-tight text-[#F2F4F0] transition-colors group-hover:text-[#C6FF00] sm:text-3xl">
                        {project.title}
                      </h3>
                    </Link>

                    <p className="mt-2 font-mono text-xs text-[#9CA29B]">
                      {project.subtitle}
                    </p>

                    <p className="mt-5 text-sm leading-relaxed text-[#9CA29B] sm:text-[15px]">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-[rgba(242,244,240,0.08)] pt-6">
                    <div className="mb-6 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[rgba(242,244,240,0.1)] bg-[#060708] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#C5CBC4]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <Link
                        to={`/work/${project.slug}`}
                        className="editorial-link inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F2F4F0] hover:text-[#C6FF00]"
                      >
                        <span>Ver Case Study</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>

                      <div className="flex items-center gap-4">
                        {(project.demoUrl || project.lovableUrl) && (
                          <a
                            href={project.demoUrl || project.lovableUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#C6FF00] hover:underline"
                          >
                            <span>Demo</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#9CA29B] hover:text-[#F2F4F0]"
                          >
                            <span>Código</span>
                            <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Live GitHub REST API Integration Module */}
        <div className="mt-24 border border-[rgba(242,244,240,0.1)] bg-[#0C0D10] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-6 border-b border-[rgba(242,244,240,0.08)] pb-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-2 w-2 bg-[#C6FF00]" aria-hidden="true" />
                <span className="type-mono-label text-[#C6FF00]">
                  LIVE GITHUB REST API
                </span>
              </div>
              <h3 className="font-display text-2xl font-medium text-[#F2F4F0] sm:text-3xl">
                Repositórios públicos no GitHub
              </h3>
              <p className="mt-2 max-w-xl text-sm text-[#9CA29B]">
                Conectado diretamente à API oficial do GitHub para exibir repositórios públicos reais, linguagem principal, tópicos, README e links de código ou demonstração.
              </p>
            </div>

            {/* Username selector & refresh */}
            <form
              onSubmit={handleUsernameSubmit}
              className="flex flex-wrap items-center gap-2"
            >
              <label htmlFor="github-username-input" className="sr-only">
                Username do GitHub
              </label>
              <div className="flex items-center border border-[rgba(242,244,240,0.16)] bg-[#060708]">
                <span className="px-3 font-mono text-xs text-[#666C66]">github.com/</span>
                <input
                  id="github-username-input"
                  type="text"
                  value={ghUsernameInput}
                  onChange={(e) => setGhUsernameInput(e.target.value)}
                  placeholder="username"
                  className="w-32 bg-transparent py-2 pr-3 font-mono text-xs text-[#F2F4F0] focus:outline-none sm:w-40"
                />
              </div>
              <button
                type="submit"
                className="border border-[rgba(242,244,240,0.2)] bg-[#131519] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F2F4F0] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
              >
                Carregar
              </button>
              <button
                type="button"
                onClick={() => loadGitHub(data.config.githubUsername, true)}
                aria-label="Atualizar repositórios do GitHub"
                className="flex h-[34px] w-[34px] items-center justify-center border border-[rgba(242,244,240,0.16)] text-[#9CA29B] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${ghLoading ? 'animate-spin' : ''}`} />
              </button>
            </form>
          </div>

          {data.config.featuredGithubRepos.length > 0 && (
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowOnlyPinnedRepos(false)}
                className={`font-mono text-[11px] uppercase tracking-[0.12em] ${
                  !showOnlyPinnedRepos ? 'text-[#C6FF00]' : 'text-[#666C66] hover:text-[#F2F4F0]'
                }`}
              >
                Relevantes ({repos.length})
              </button>
              <span className="text-[#666C66]">/</span>
              <button
                type="button"
                onClick={() => setShowOnlyPinnedRepos(true)}
                className={`font-mono text-[11px] uppercase tracking-[0.12em] ${
                  showOnlyPinnedRepos ? 'text-[#C6FF00]' : 'text-[#666C66] hover:text-[#F2F4F0]'
                }`}
              >
                Em destaque ({data.config.featuredGithubRepos.length})
              </button>
            </div>
          )}

          {/* GitHub States */}
          {ghLoading ? (
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((n) => (
                <div
                  key={n}
                  className="h-44 animate-pulse border border-[rgba(242,244,240,0.07)] bg-[#060708]"
                />
              ))}
            </div>
          ) : ghError ? (
            <div className="mt-8 flex items-start gap-3 border border-[rgba(242,244,240,0.12)] bg-[#060708] p-5 text-sm text-[#9CA29B]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C6FF00]" aria-hidden="true" />
              <div>
                <p className="text-[#F2F4F0]">{ghError}</p>
                <p className="mt-1 text-xs text-[#666C66]">
                  Nenhum repositório fictício é exibido como substituto. Você também pode cadastrar projetos Lovable ou links manuais no{' '}
                  <Link to="/studio" className="text-[#C6FF00] underline">
                    Studio
                  </Link>
                  .
                </p>
              </div>
            </div>
          ) : visibleRepos.length === 0 ? (
            <div className="mt-8 border border-[rgba(242,244,240,0.1)] bg-[#060708] p-6 text-sm text-[#9CA29B]">
              Nenhum repositório público original encontrado para{' '}
              <span className="font-mono text-[#F2F4F0]">@{data.config.githubUsername}</span>.
              Novos repositórios públicos aparecerão aqui automaticamente.
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {visibleRepos.map((repo) => (
                <article
                  key={repo.id}
                  className="flex flex-col justify-between border border-[rgba(242,244,240,0.09)] bg-[#060708] p-5 transition-colors hover:border-[rgba(198,255,0,0.4)]"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C6FF00]">
                        {repo.language || 'Repository'}
                      </span>
                      <div className="flex items-center gap-3 font-mono text-[10px] text-[#666C66]">
                        {repo.hasReadme && (
                          <span
                            title="Repositório possui README"
                            className="inline-flex items-center gap-1 text-[#9CA29B]"
                          >
                            <BookOpen className="h-3 w-3 text-[#C6FF00]" aria-hidden="true" />
                            README
                          </span>
                        )}
                        {repo.stargazers_count > 0 && (
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3 w-3" aria-hidden="true" />
                            {repo.stargazers_count}
                          </span>
                        )}
                      </div>
                    </div>

                    <h4 className="font-display text-lg font-medium text-[#F2F4F0]">
                      {repo.name}
                    </h4>

                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#9CA29B]">
                      {repo.description ||
                        repo.readmeExcerpt ||
                        'Repositório público disponível para inspeção no GitHub.'}
                    </p>

                    {repo.topics && repo.topics.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {repo.topics.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="border border-[rgba(242,244,240,0.09)] px-2 py-0.5 font-mono text-[9px] uppercase text-[#9CA29B]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[rgba(242,244,240,0.07)] pt-4">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F2F4F0] hover:text-[#C6FF00]"
                    >
                      <span>Código</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    {repo.homepage && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#C6FF00] hover:underline"
                      >
                        <span>Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
