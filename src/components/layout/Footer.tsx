import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { BrandMark } from '../ui/BrandMark';
import { usePortfolio } from '../../context/PortfolioContext';

export const Footer: React.FC = () => {
  const { data } = usePortfolio();
  const location = useLocation();
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  const jumpTo = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[rgba(242,244,240,0.09)] bg-[#060708] pt-16 pb-10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 border-b border-[rgba(242,244,240,0.08)] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <BrandMark size={26} className="text-[#F2F4F0]" />
              <span className="type-mono-label text-[#C6FF00]">HERBERT ISHIMURA.</span>
            </div>
            <p className="font-display text-2xl font-medium tracking-tight text-[#F2F4F0] sm:text-3xl">
              Designed with intention. Built with curiosity.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 lg:col-span-5 lg:justify-end">
            {[
              { id: 'about', label: 'About' },
              { id: 'disciplines', label: 'What I Do' },
              { id: 'work', label: 'Work' },
              { id: 'tools', label: 'Tools' },
              { id: 'education', label: 'Education' },
              { id: 'contact', label: 'Contact' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9CA29B] transition-colors hover:text-[#C6FF00]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-[#666C66]">
            {data.config.location} — © {currentYear} {data.config.fullName}.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            {data.config.contact.githubUrl && (
              <a
                href={data.config.contact.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9CA29B] hover:text-[#C6FF00]"
              >
                GitHub
              </a>
            )}
            {data.config.contact.linkedinUrl && (
              <a
                href={data.config.contact.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9CA29B] hover:text-[#C6FF00]"
              >
                LinkedIn
              </a>
            )}
            {data.config.contact.behanceUrl && (
              <a
                href={data.config.contact.behanceUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9CA29B] hover:text-[#C6FF00]"
              >
                Behance
              </a>
            )}
            <Link
              to="/studio"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#666C66] hover:text-[#C6FF00]"
            >
              Studio
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Voltar ao topo"
              className="inline-flex h-9 w-9 items-center justify-center border border-[rgba(242,244,240,0.16)] text-[#9CA29B] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
