import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BrandMark } from '../ui/BrandMark';
import { usePortfolio } from '../../context/PortfolioContext';

const NAV_ITEMS = [
  { id: 'about', index: '02', label: 'About' },
  { id: 'disciplines', index: '03', label: 'What I Do' },
  { id: 'work', index: '04', label: 'Work' },
  { id: 'tools', index: '05', label: 'Tools' },
  { id: 'education', index: '06', label: 'Education' },
  { id: 'approach', index: '07', label: 'Approach' },
  { id: 'contact', index: '09', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const { data } = usePortfolio();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [scrolled, setScrolled] = useState(false);
  const [brazilTime, setBrazilTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('pt-BR', {
          timeZone: 'America/Sao_Paulo',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setBrazilTime(`${formatted} BRT`);
      } catch {
        setBrazilTime('BRT');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== '/') return;
    const ids = ['hero', ...NAV_ITEMS.map((i) => i.id)];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-colors duration-300 ${
          scrolled
            ? 'border-b border-[rgba(242,244,240,0.08)] bg-[#060708]/85 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            to="/"
            onClick={() => {
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="group flex items-center gap-3"
            aria-label="Herbert Ishimura — Início"
          >
            <BrandMark
              size={26}
              className="text-[#F2F4F0] transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="font-display text-xs font-semibold tracking-[0.12em] text-[#F2F4F0] uppercase sm:text-[13px]">
                {data.config.displayName}
              </span>
              <span className="hidden font-mono text-[10px] tracking-[0.12em] text-[#666C66] uppercase sm:block">
                BRASIL · {brazilTime}
              </span>
            </div>
          </Link>

          {/* Desktop minimalist nav */}
          <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === '/' && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`group relative py-1 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    isActive ? 'text-[#C6FF00]' : 'text-[#9CA29B] hover:text-[#F2F4F0]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute -bottom-1 left-0 right-0 h-[1px] bg-[#C6FF00]"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right action & mobile menu toggle */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="hidden items-center gap-1.5 border border-[rgba(242,244,240,0.16)] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F2F4F0] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00] sm:inline-flex"
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              className="flex h-10 w-10 items-center justify-center border border-[rgba(242,244,240,0.16)] text-[#F2F4F0] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00] lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen architectural drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[95] flex flex-col justify-between bg-[#060708] px-6 pt-24 pb-8 lg:hidden"
          >
            <nav aria-label="Menu mobile" className="flex flex-col divide-y divide-[rgba(242,244,240,0.08)]">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="flex items-baseline justify-between py-4 text-left transition-colors hover:text-[#C6FF00]"
                >
                  <span className="font-display text-2xl font-medium text-[#F2F4F0]">
                    {item.label}
                  </span>
                  <span className="type-mono-label text-[#C6FF00]">{item.index}</span>
                </button>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t border-[rgba(242,244,240,0.1)] pt-5">
              <div className="type-mono-label text-[#9CA29B]">
                {data.config.location} · {brazilTime}
              </div>
              <Link
                to="/studio"
                onClick={() => setMenuOpen(false)}
                className="type-mono-label text-[#666C66] hover:text-[#C6FF00]"
              >
                Studio
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
