import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Send,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { MagneticButton } from '../ui/MagneticButton';
import { usePortfolio } from '../../context/PortfolioContext';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot anti-spam field
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const ContactSection: React.FC = () => {
  const { data } = usePortfolio();
  const { contact } = data.config;

  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [lastSubmitAt, setLastSubmitAt] = useState<number>(0);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'info' | 'error';
    text: string;
  } | null>(null);

  const handleCopyEmail = async () => {
    if (!contact.email) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // clipboard blocked
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Informe seu nome (mínimo 2 caracteres).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Informe um endereço de e-mail válido.';
    }
    if (form.message.trim().length < 12) {
      next.message = 'Conte um pouco mais sobre o projeto ou assunto (mínimo 12 caracteres).';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    // Silent honeypot spam trap
    if (form.website.trim() !== '') {
      setFeedback({
        type: 'success',
        text: 'Mensagem recebida.',
      });
      return;
    }

    // Simple client anti-spam cooldown (15s)
    if (Date.now() - lastSubmitAt < 15000) {
      setFeedback({
        type: 'error',
        text: 'Aguarde alguns segundos antes de enviar outra mensagem.',
      });
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      if (contact.endpointUrl) {
        const res = await fetch(contact.endpointUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim() || 'Contato via Portfólio',
            message: form.message.trim(),
          }),
        });
        if (!res.ok) throw new Error('Falha no envio ao endpoint configurado.');
        setLastSubmitAt(Date.now());
        setForm({ name: '', email: '', subject: '', message: '', website: '' });
        setFeedback({
          type: 'success',
          text: 'Mensagem enviada com sucesso. Retornarei em breve.',
        });
      } else if (contact.email) {
        const subject = encodeURIComponent(
          form.subject.trim() || `Contato via Portfólio — ${form.name.trim()}`
        );
        const body = encodeURIComponent(
          `Nome: ${form.name.trim()}\nE-mail: ${form.email.trim()}\n\n${form.message.trim()}`
        );
        window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
        setLastSubmitAt(Date.now());
        setFeedback({
          type: 'info',
          text: 'Seu cliente de e-mail foi aberto com a mensagem preenchida para envio direto.',
        });
      } else {
        setFeedback({
          type: 'info',
          text: 'Formulário validado! Configure seu e-mail profissional ou endpoint de envio no painel Studio (ou .env) para habilitar o disparo direto.',
        });
      }
    } catch {
      setFeedback({
        type: 'error',
        text: 'Não foi possível enviar no momento. Tente novamente ou utilize um dos canais diretos ao lado.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const socialChannels = [
    {
      label: 'GitHub',
      url: contact.githubUrl,
      handle: `@${data.config.githubUsername}`,
    },
    {
      label: 'LinkedIn',
      url: contact.linkedinUrl,
      handle: contact.linkedinUrl ? 'Perfil profissional' : 'Configurável no Studio',
    },
    ...(contact.behanceUrl
      ? [
          {
            label: 'Behance',
            url: contact.behanceUrl,
            handle: 'Portfólio visual',
          },
        ]
      : []),
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#090A0C] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div id="contact-heading">
          <SectionHeader
            index="09"
            eyebrow="CONTACT"
            title="Have an idea? Let's make it real."
            description="Aberto a conversas sobre produtos digitais, design de interfaces, desenvolvimento front-end e novas oportunidades."
          />
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Direct Channels */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div className="space-y-6">
              {/* Configurable Email Card */}
              <div className="border border-[rgba(242,244,240,0.1)] bg-[#060708] p-6">
                <div className="mb-3 flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#C6FF00]" aria-hidden="true" />
                  <span className="type-mono-label text-[#9CA29B]">E-MAIL PROFISSIONAL</span>
                </div>

                {contact.email ? (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={`mailto:${contact.email}`}
                      className="font-display text-lg font-medium text-[#F2F4F0] hover:text-[#C6FF00] sm:text-xl"
                    >
                      {contact.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 border border-[rgba(242,244,240,0.16)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#9CA29B] hover:border-[#C6FF00] hover:text-[#C6FF00]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#C6FF00]" />
                          Copiado
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copiar
                        </>
                      )}
                    </button>
                  </div>
                ) : (
                  <p className="text-sm text-[#9CA29B]">
                    E-mail profissional configurável via{' '}
                    <Link to="/studio" className="text-[#C6FF00] underline">
                      Studio
                    </Link>
                    .
                  </p>
                )}
              </div>

              {/* Social Links */}
              <div className="divide-y divide-[rgba(242,244,240,0.09)] border-y border-[rgba(242,244,240,0.09)]">
                {socialChannels.map((ch) =>
                  ch.url ? (
                    <a
                      key={ch.label}
                      href={ch.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between py-5 transition-colors hover:text-[#C6FF00]"
                    >
                      <div>
                        <span className="block font-display text-lg font-medium text-[#F2F4F0] group-hover:text-[#C6FF00]">
                          {ch.label}
                        </span>
                        <span className="font-mono text-xs text-[#666C66]">{ch.handle}</span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#9CA29B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C6FF00]" />
                    </a>
                  ) : (
                    <div
                      key={ch.label}
                      className="flex items-center justify-between py-5 text-[#666C66]"
                    >
                      <div>
                        <span className="block font-display text-lg font-medium text-[#9CA29B]">
                          {ch.label}
                        </span>
                        <span className="font-mono text-xs">{ch.handle}</span>
                      </div>
                      <Link
                        to="/studio"
                        className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#C6FF00] hover:underline"
                      >
                        Configurar
                      </Link>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="type-mono-label text-[#666C66]">
              BASEADO NO BRASIL · DISPONÍVEL PARA CONEXÕES REMOTAS E PRESENCIAIS
            </div>
          </div>

          {/* Right: Accessible Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="corner-ticks border border-[rgba(242,244,240,0.1)] bg-[#060708] p-6 sm:p-8 lg:p-10"
            >
              {/* Honeypot field hidden from human users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#9CA29B]"
                  >
                    Nome *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, name: e.target.value }));
                      if (errors.name) setErrors((er) => ({ ...er, name: undefined }));
                    }}
                    placeholder="Seu nome"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full border border-[rgba(242,244,240,0.14)] bg-[#0C0D10] px-4 py-3 text-sm text-[#F2F4F0] placeholder:text-[#666C66] focus:border-[#C6FF00] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#FF5E5E]" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#9CA29B]"
                  >
                    E-mail *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, email: e.target.value }));
                      if (errors.email) setErrors((er) => ({ ...er, email: undefined }));
                    }}
                    placeholder="voce@empresa.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full border border-[rgba(242,244,240,0.14)] bg-[#0C0D10] px-4 py-3 text-sm text-[#F2F4F0] placeholder:text-[#666C66] focus:border-[#C6FF00] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#FF5E5E]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#9CA29B]"
                >
                  Assunto / Contexto
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  placeholder="Ex.: Projeto de produto, oportunidade, colaboração..."
                  className="w-full border border-[rgba(242,244,240,0.14)] bg-[#0C0D10] px-4 py-3 text-sm text-[#F2F4F0] placeholder:text-[#666C66] focus:border-[#C6FF00] focus:outline-none"
                />
              </div>

              <div className="mt-6">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#9CA29B]"
                >
                  Mensagem *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, message: e.target.value }));
                    if (errors.message) setErrors((er) => ({ ...er, message: undefined }));
                  }}
                  placeholder="Conte sobre a ideia, o desafio ou como podemos trabalhar juntos..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full resize-y border border-[rgba(242,244,240,0.14)] bg-[#0C0D10] px-4 py-3 text-sm text-[#F2F4F0] placeholder:text-[#666C66] focus:border-[#C6FF00] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 font-mono text-[11px] text-[#FF5E5E]" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`mt-6 flex items-start gap-3 border p-4 text-xs leading-relaxed ${
                    feedback.type === 'success'
                      ? 'border-[rgba(198,255,0,0.45)] bg-[rgba(198,255,0,0.06)] text-[#C6FF00]'
                      : feedback.type === 'error'
                        ? 'border-[rgba(255,94,94,0.45)] bg-[rgba(255,94,94,0.06)] text-[#FF8A8A]'
                        : 'border-[rgba(242,244,240,0.2)] bg-[#0C0D10] text-[#F2F4F0]'
                  }`}
                >
                  {feedback.type === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C6FF00]" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <MagneticButton type="submit" variant="primary" disabled={submitting} cursorLabel="SEND">
                  <span>{submitting ? 'Enviando...' : 'Iniciar conversa'}</span>
                  <Send className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>

                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#666C66]">
                  PROTEÇÃO ANTI-SPAM ATIVA
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
