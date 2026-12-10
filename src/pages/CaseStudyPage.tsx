import React, { useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, ExternalLink, GitBranch, Sparkles } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { ProjectArtwork } from '../components/portfolio/ProjectArtwork';

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { data } = usePortfolio();

  const currentIndex = data.projects.findIndex((p) => p.slug === slug);
  const project = data.projects[currentIndex];

  useEffect(() => {
    window.scrollTo(0, 0);
    if (project) {
      document.title = `${project.title} — Herbert Ishimura`;
    }
    return () => {
      document.title = 'Herbert Ishimura — Digital Designer, Product & Front-end';
    };
  }, [project]);

  if (!project) {
    return (
      <main id="main-content" className="min-h-screen bg-[#060708] pt-32 pb-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <p className="type-mono-label text-[#C6FF00]">404 // CASE STUDY</p>
          <h1 className="type-section mt-4 text-[#F2F4F0]">Projeto não encontrado.</h1>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="mt-8 inline-flex items-center gap-2 border border-[rgba(242,244,240,0.2)] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#F2F4F0] hover:border-[#C6FF00] hover:text-[#C6FF00]"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar ao portfólio
          </button>
        </div>
      </main>
    );
  }

  const nextProject = data.projects[(currentIndex + 1) % data.projects.length];

  const sections = [
    { num: '01', label: 'Contexto', content: project.caseStudy.context },
    { num: '02', label: 'Problema ou Oportunidade', content: project.caseStudy.problemOrOpportunity },
    { num: '03', label: 'Objetivo', content: project.caseStudy.objective },
    { num: '04', label: 'Processo Criativo', content: project.caseStudy.creativeProcess },
    { num: '05', label: 'Estratégia de UX', content: project.caseStudy.uxStrategy },
    { num: '06', label: 'Direção de Arte', content: project.caseStudy.artDirection },
    { num: '07', label: 'Solução Desenvolvida', content: project.caseStudy.solution },
  ];

  return (
    <motion.main
      id="main-content"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen bg-[#060708] pt-24 pb-24 sm:pt-32"
    >
      <article className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Back Breadcrumb */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(242,244,240,0.09)] pb-5">
          <Link
            to="/#work"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#9CA29B] transition-colors hover:text-[#C6FF00]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Voltar para Selected Work</span>
          </Link>

          <div className="flex items-center gap-3">
            {project.source === 'lovable' && (
              <span className="inline-flex items-center gap-1 border border-[rgba(242,244,240,0.2)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F2F4F0]">
                <Sparkles className="h-3 w-3 text-[#C6FF00]" aria-hidden="true" />
                Lovable
              </span>
            )}
            <span className="border border-[rgba(198,255,0,0.4)] bg-[rgba(198,255,0,0.07)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C6FF00]">
              Status: {project.status}
            </span>
          </div>
        </div>

        {/* Case Hero */}
        <header className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="type-mono-label mb-4 text-[#9CA29B]">
              {project.categories.join(' // ')}
            </p>
            <h1 className="type-section text-[#F2F4F0]">{project.title}</h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#9CA29B] sm:text-lg">
              {project.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            {(project.demoUrl || project.lovableUrl) && (
              <a
                href={project.demoUrl || project.lovableUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#C6FF00] px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#060708] transition-colors hover:bg-[#D8FF4D]"
              >
                <span>Acessar Projeto</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[rgba(242,244,240,0.2)] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#F2F4F0] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
              >
                <span>Repositório</span>
                <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </header>

        {/* Primary Visual Canvas */}
        <div className="corner-ticks mb-16 aspect-[16/9] w-full overflow-hidden border border-[rgba(242,244,240,0.1)] bg-[#0C0D10]">
          <ProjectArtwork
            variant={project.artworkVariant}
            title={project.title}
            coverImageUrl={project.coverImageUrl}
            status={project.status}
          />
        </div>

        {/* Metadata Strip */}
        <div className="mb-16 grid grid-cols-1 gap-px border border-[rgba(242,244,240,0.09)] bg-[rgba(242,244,240,0.09)] sm:grid-cols-3">
          <div className="bg-[#0C0D10] p-6">
            <span className="type-mono-label text-[#666C66]">ESTÁGIO</span>
            <p className="mt-2 font-display text-lg text-[#F2F4F0]">{project.status}</p>
          </div>
          <div className="bg-[#0C0D10] p-6">
            <span className="type-mono-label text-[#666C66]">DISCIPLINAS</span>
            <p className="mt-2 font-display text-lg text-[#F2F4F0]">
              {project.categories.join(', ')}
            </p>
          </div>
          <div className="bg-[#0C0D10] p-6">
            <span className="type-mono-label text-[#666C66]">TECNOLOGIAS &amp; MÉTODOS</span>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="border border-[rgba(242,244,240,0.12)] px-2 py-0.5 font-mono text-[10px] uppercase text-[#C5CBC4]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Structured Case Study Sections */}
        <div className="divide-y divide-[rgba(242,244,240,0.08)] border-y border-[rgba(242,244,240,0.08)]">
          {sections.map((sec) => (
            <section
              key={sec.num}
              className="grid grid-cols-1 gap-4 py-10 lg:grid-cols-12 lg:py-14"
            >
              <div className="lg:col-span-4">
                <span className="font-mono text-xs text-[#C6FF00]">{sec.num} //</span>
                <h2 className="mt-1 font-display text-2xl font-medium text-[#F2F4F0]">
                  {sec.label}
                </h2>
              </div>
              <div className="lg:col-span-8">
                <p className="max-w-3xl text-base leading-[1.85] text-[#C5CBC4] sm:text-lg">
                  {sec.content}
                </p>
              </div>
            </section>
          ))}

          {/* Gallery / Prototypes */}
          <section className="grid grid-cols-1 gap-4 py-10 lg:grid-cols-12 lg:py-14">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs text-[#C6FF00]">08 //</span>
              <h2 className="mt-1 font-display text-2xl font-medium text-[#F2F4F0]">
                Imagens e Protótipos
              </h2>
            </div>
            <div className="lg:col-span-8">
              {project.galleryImages && project.galleryImages.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {project.galleryImages.map((img, i) => (
                    <figure
                      key={i}
                      className="border border-[rgba(242,244,240,0.1)] bg-[#0C0D10]"
                    >
                      <img
                        src={img.url}
                        alt={img.caption}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover"
                      />
                      <figcaption className="border-t border-[rgba(242,244,240,0.08)] px-4 py-3 font-mono text-[11px] text-[#9CA29B]">
                        {img.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ) : (
                <div className="border border-[rgba(242,244,240,0.1)] bg-[#0C0D10] p-6 text-sm text-[#9CA29B]">
                  Capturas finais e protótipos interativos deste case estão em organização. Nenhum mockup fictício é inserido antes da validação dos entregáveis reais.
                </div>
              )}
            </div>
          </section>

          {/* Documented Outcome (Strict honesty rule) */}
          <section className="grid grid-cols-1 gap-4 py-10 lg:grid-cols-12 lg:py-14">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs text-[#C6FF00]">09 //</span>
              <h2 className="mt-1 font-display text-2xl font-medium text-[#F2F4F0]">
                Resultado
              </h2>
            </div>
            <div className="lg:col-span-8">
              {project.caseStudy.outcome ? (
                <p className="max-w-3xl text-base leading-[1.85] text-[#C5CBC4] sm:text-lg">
                  {project.caseStudy.outcome}
                </p>
              ) : (
                <p className="max-w-3xl border-l-2 border-[#C6FF00] pl-5 text-sm leading-relaxed text-[#9CA29B]">
                  Este registro corresponde a um projeto{' '}
                  <strong className="font-medium text-[#F2F4F0]">{project.status.toLowerCase()}</strong>.
                  Resultados comerciais ou métricas de impacto só são publicados quando efetivamente medidos e documentados.
                </p>
              )}
            </div>
          </section>
        </div>

        {/* Next Project Editorial Footer */}
        {nextProject && nextProject.slug !== project.slug && (
          <div className="mt-16 border border-[rgba(242,244,240,0.1)] bg-[#0C0D10] p-8 sm:p-10">
            <span className="type-mono-label text-[#666C66]">NEXT CASE STUDY</span>
            <Link
              to={`/work/${nextProject.slug}`}
              className="group mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
            >
              <div>
                <h3 className="font-display text-3xl font-medium text-[#F2F4F0] transition-colors group-hover:text-[#C6FF00] sm:text-4xl">
                  {nextProject.title}
                </h3>
                <p className="mt-2 text-sm text-[#9CA29B]">{nextProject.subtitle}</p>
              </div>
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#C6FF00]">
                <span>Explorar próximo</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </div>
        )}
      </article>
    </motion.main>
  );
};
