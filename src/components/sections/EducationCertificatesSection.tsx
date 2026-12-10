import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  GraduationCap,
  Award,
  ExternalLink,
  FileText,
  X,
  Plus,
  Maximize2,
  ShieldCheck,
} from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { usePortfolio } from '../../context/PortfolioContext';
import type { CertificateItem } from '../../types/portfolio';

export const EducationCertificatesSection: React.FC = () => {
  const { data } = usePortfolio();
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative border-b border-[rgba(242,244,240,0.08)] bg-[#060708] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div id="education-heading">
          <SectionHeader
            index="06"
            eyebrow="CERTIFICATES & EDUCATION"
            title="Continuous study. Verified foundations."
            description="Formação acadêmica estruturada e acervo de certificados exibindo exclusivamente documentos efetivamente cadastrados."
          />
        </div>

        {/* ZONE A — ACADEMIC EDUCATION */}
        <div className="mb-16">
          <div className="mb-6 flex items-center gap-3">
            <GraduationCap className="h-4 w-4 text-[#C6FF00]" aria-hidden="true" />
            <h3 className="type-mono-label text-[#F2F4F0]">ACADEMIC EDUCATION</h3>
          </div>

          <div className="divide-y divide-[rgba(242,244,240,0.09)] border-y border-[rgba(242,244,240,0.09)]">
            {data.education.map((edu, idx) => (
              <div
                key={edu.id}
                className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12 lg:items-center"
              >
                <div className="flex items-center gap-4 lg:col-span-3">
                  <span className="font-mono text-xs text-[#666C66]">
                    0{idx + 1}
                  </span>
                  <span className="type-mono-label text-[#9CA29B]">{edu.level}</span>
                </div>

                <div className="lg:col-span-5">
                  <h4 className="font-display text-xl font-medium text-[#F2F4F0] sm:text-2xl">
                    {edu.title}
                  </h4>
                  {edu.institution && (
                    <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-[#C6FF00]">
                      {edu.institution}
                    </p>
                  )}
                </div>

                <div className="lg:col-span-3">
                  <p className="text-xs leading-relaxed text-[#9CA29B]">{edu.summary}</p>
                </div>

                <div className="lg:col-span-1 lg:text-right">
                  <span
                    className={`inline-block border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] ${
                      edu.status === 'Em andamento'
                        ? 'border-[rgba(198,255,0,0.45)] text-[#C6FF00]'
                        : 'border-[rgba(242,244,240,0.16)] text-[#9CA29B]'
                    }`}
                  >
                    {edu.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ZONE B — CERTIFICATES & COURSES */}
        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Award className="h-4 w-4 text-[#C6FF00]" aria-hidden="true" />
              <h3 className="type-mono-label text-[#F2F4F0]">CERTIFICATES &amp; COURSES</h3>
            </div>
            <Link
              to="/studio"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.13em] text-[#9CA29B] transition-colors hover:text-[#C6FF00]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Gerenciar certificados</span>
            </Link>
          </div>

          {data.certificates.length === 0 ? (
            <div className="corner-ticks border border-[rgba(242,244,240,0.1)] bg-[#0C0D10] p-8 sm:p-10">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <span className="type-mono-label text-[#C6FF00]">
                    VERIFIED ARCHIVE // ZERO FICTIONAL ENTRIES
                  </span>
                  <h4 className="mt-2 font-display text-xl font-medium text-[#F2F4F0] sm:text-2xl">
                    Galeria pronta para receber certificados reais.
                  </h4>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9CA29B]">
                    Por política de transparência, nenhum certificado fictício é exibido neste espaço. Cursos complementares, cargas horárias, códigos de autenticação, links de verificação e arquivos PDF ou imagem podem ser cadastrados a qualquer momento pelo painel Studio.
                  </p>
                </div>
                <div className="lg:col-span-4 lg:justify-self-end">
                  <Link
                    to="/studio"
                    className="inline-flex items-center gap-2 border border-[rgba(242,244,240,0.2)] bg-[#060708] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#F2F4F0] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Cadastrar no Studio</span>
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {data.certificates.map((cert) => (
                <article
                  key={cert.id}
                  className="group flex flex-col justify-between border border-[rgba(242,244,240,0.1)] bg-[#0C0D10] transition-colors hover:border-[rgba(198,255,0,0.45)]"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[rgba(242,244,240,0.08)] bg-[#060708] text-left"
                    aria-label={`Ampliar certificado ${cert.courseName}`}
                  >
                    {cert.assetUrl && cert.assetType === 'image' ? (
                      <img
                        src={cert.assetUrl}
                        alt={`Certificado ${cert.courseName} — ${cert.institution}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-[#9CA29B]">
                        <FileText className="h-8 w-8 text-[#C6FF00]" aria-hidden="true" />
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
                          {cert.assetType === 'pdf' ? 'DOCUMENTO PDF' : 'CERTIFICADO REGISTRADO'}
                        </span>
                      </div>
                    )}
                    <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center border border-[rgba(242,244,240,0.2)] bg-[#060708]/85 text-[#F2F4F0] transition-colors group-hover:border-[#C6FF00] group-hover:text-[#C6FF00]">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C6FF00]">
                        {cert.institution}
                      </span>
                      <h4 className="mt-2 font-display text-lg font-medium text-[#F2F4F0]">
                        {cert.courseName}
                      </h4>
                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-[#9CA29B]">
                        <span>Conclusão: {cert.completionDate}</span>
                        {cert.workloadHours && <span>Carga: {cert.workloadHours}h</span>}
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[rgba(242,244,240,0.08)] pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F2F4F0] hover:text-[#C6FF00]"
                      >
                        Visualizar
                      </button>
                      {cert.verificationUrl && (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#C6FF00] hover:underline"
                        >
                          <span>Verificar</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Expanded Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[180] flex items-center justify-center bg-[#060708]/90 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[rgba(242,244,240,0.16)] bg-[#0C0D10]"
            >
              <div className="flex items-center justify-between border-b border-[rgba(242,244,240,0.09)] px-6 py-4">
                <span className="type-mono-label text-[#C6FF00]">
                  {selectedCert.institution}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Fechar visualização do certificado"
                  className="flex h-8 w-8 items-center justify-center border border-[rgba(242,244,240,0.16)] text-[#F2F4F0] hover:border-[#C6FF00] hover:text-[#C6FF00]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {selectedCert.assetUrl && selectedCert.assetType === 'image' && (
                <div className="bg-[#060708] p-4">
                  <img
                    src={selectedCert.assetUrl}
                    alt={selectedCert.courseName}
                    className="mx-auto max-h-[55vh] w-auto object-contain"
                  />
                </div>
              )}

              {selectedCert.assetUrl && selectedCert.assetType === 'pdf' && (
                <div className="border-b border-[rgba(242,244,240,0.08)] bg-[#060708] p-6 text-center">
                  <a
                    href={selectedCert.assetUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#C6FF00] px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#060708]"
                  >
                    <FileText className="h-4 w-4" />
                    Abrir arquivo PDF
                  </a>
                </div>
              )}

              <div className="p-6 sm:p-8">
                <h4
                  id="cert-modal-title"
                  className="font-display text-2xl font-medium text-[#F2F4F0]"
                >
                  {selectedCert.courseName}
                </h4>

                <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[rgba(242,244,240,0.08)] pt-6 sm:grid-cols-2">
                  <div>
                    <dt className="type-mono-label text-[#666C66]">DATA DE CONCLUSÃO</dt>
                    <dd className="mt-1 text-sm text-[#F2F4F0]">{selectedCert.completionDate}</dd>
                  </div>
                  {selectedCert.workloadHours && (
                    <div>
                      <dt className="type-mono-label text-[#666C66]">CARGA HORÁRIA</dt>
                      <dd className="mt-1 text-sm text-[#F2F4F0]">
                        {selectedCert.workloadHours} horas
                      </dd>
                    </div>
                  )}
                  {selectedCert.authCode && (
                    <div className="sm:col-span-2">
                      <dt className="type-mono-label text-[#666C66]">CÓDIGO DE AUTENTICAÇÃO</dt>
                      <dd className="mt-1 inline-flex items-center gap-2 font-mono text-xs text-[#C6FF00]">
                        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                        {selectedCert.authCode}
                      </dd>
                    </div>
                  )}
                </dl>

                {selectedCert.verificationUrl && (
                  <div className="mt-6">
                    <a
                      href={selectedCert.verificationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 border border-[#C6FF00] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#C6FF00] hover:bg-[#C6FF00] hover:text-[#060708]"
                    >
                      <span>Link oficial de verificação</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
