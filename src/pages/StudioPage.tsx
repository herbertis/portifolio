import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Download,
  Lock,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
  CloudUpload,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import type {
  CertificateItem,
  FamiliarityLevel,
  PortfolioProject,
  ProjectCategory,
  ProjectStatus,
} from '../types/portfolio';

type StudioTab = 'profile' | 'projects' | 'certificates' | 'tools';

const CONFIGURED_PASSCODE = (import.meta.env.VITE_STUDIO_PASSCODE as string | undefined) || '';

export const StudioPage: React.FC = () => {
  const {
    data,
    updateConfig,
    upsertProject,
    deleteProject,
    upsertCertificate,
    deleteCertificate,
    setTools,
    importData,
    resetToDefaults,
    syncToSupabase,
    supabaseReady,
  } = usePortfolio();

  const [unlocked, setUnlocked] = useState(() => {
    if (typeof window === 'undefined') return false;
    return sessionStorage.getItem('hi_studio_unlocked') === '1';
  });
  const [passInput, setPassInput] = useState('');
  const [passError, setPassError] = useState('');
  const [activeTab, setActiveTab] = useState<StudioTab>('profile');
  const [notice, setNotice] = useState<string | null>(null);

  // New Lovable / Custom Project draft state
  const [newProj, setNewProj] = useState({
    title: '',
    subtitle: '',
    shortDescription: '',
    status: 'Publicado' as ProjectStatus,
    category: 'Product Design' as ProjectCategory,
    technologies: '',
    lovableUrl: '',
    repoUrl: '',
    coverImageUrl: '',
    context: '',
  });

  // New Certificate draft state
  const [newCert, setNewCert] = useState({
    institution: '',
    courseName: '',
    completionDate: '',
    workloadHours: '',
    authCode: '',
    verificationUrl: '',
    assetUrl: '',
    assetType: 'image' as 'image' | 'pdf',
  });

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 4000);
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!CONFIGURED_PASSCODE) {
      sessionStorage.setItem('hi_studio_unlocked', '1');
      setUnlocked(true);
      return;
    }
    if (passInput === CONFIGURED_PASSCODE) {
      sessionStorage.setItem('hi_studio_unlocked', '1');
      setUnlocked(true);
      setPassError('');
    } else {
      setPassError('Código de acesso inválido.');
    }
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProj.title.trim()) return;
    const slug = newProj.title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const item: PortfolioProject = {
      id: `proj-${Date.now()}`,
      slug: slug || `projeto-${Date.now()}`,
      title: newProj.title.trim(),
      subtitle: newProj.subtitle.trim() || 'Projeto digital autoral',
      shortDescription:
        newProj.shortDescription.trim() ||
        'Projeto cadastrado manualmente via Studio.',
      categories: [newProj.category],
      status: newProj.status,
      source: newProj.lovableUrl.trim() ? 'lovable' : 'curated',
      featured: true,
      technologies: newProj.technologies
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      artworkVariant: 'minimal-system',
      coverImageUrl: newProj.coverImageUrl.trim() || undefined,
      lovableUrl: newProj.lovableUrl.trim() || undefined,
      demoUrl: newProj.lovableUrl.trim() || undefined,
      repoUrl: newProj.repoUrl.trim() || undefined,
      caseStudy: {
        context:
          newProj.context.trim() ||
          'Contexto do projeto em documentação pelo autor.',
        problemOrOpportunity: 'Oportunidade explorada durante a concepção do projeto.',
        objective: 'Estruturar e entregar uma experiência digital clara e funcional.',
        creativeProcess: 'Exploração conceitual, prototipação e refinamento iterativo.',
        uxStrategy: 'Foco em clareza de navegação, responsividade e redução de atrito.',
        artDirection: 'Direção visual alinhada ao posicionamento da marca e do produto.',
        solution: newProj.shortDescription.trim() || 'Solução digital implementada.',
      },
    };

    upsertProject(item);
    setNewProj({
      title: '',
      subtitle: '',
      shortDescription: '',
      status: 'Publicado',
      category: 'Product Design',
      technologies: '',
      lovableUrl: '',
      repoUrl: '',
      coverImageUrl: '',
      context: '',
    });
    flash(`Projeto "${item.title}" adicionado ao portfólio.`);
  };

  const handleAddCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCert.institution.trim() || !newCert.courseName.trim()) return;
    const cert: CertificateItem = {
      id: `cert-${Date.now()}`,
      institution: newCert.institution.trim(),
      courseName: newCert.courseName.trim(),
      completionDate: newCert.completionDate.trim() || 'Informar data',
      workloadHours: newCert.workloadHours.trim() || undefined,
      authCode: newCert.authCode.trim() || undefined,
      verificationUrl: newCert.verificationUrl.trim() || undefined,
      assetUrl: newCert.assetUrl.trim() || undefined,
      assetType: newCert.assetType,
    };
    upsertCertificate(cert);
    setNewCert({
      institution: '',
      courseName: '',
      completionDate: '',
      workloadHours: '',
      authCode: '',
      verificationUrl: '',
      assetUrl: '',
      assetType: 'image',
    });
    flash(`Certificado "${cert.courseName}" registrado.`);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'herbert-ishimura-portfolio-data.json';
    a.click();
    URL.revokeObjectURL(url);
    flash('Backup JSON exportado.');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed && parsed.config && Array.isArray(parsed.projects)) {
          importData(parsed);
          flash('Dados importados com sucesso.');
        } else {
          flash('Formato de JSON inválido.');
        }
      } catch {
        flash('Erro ao ler o arquivo JSON.');
      }
    };
    reader.readAsText(file);
  };

  const handleSupabaseSync = async () => {
    const res = await syncToSupabase();
    flash(res.ok ? 'Sincronizado com Supabase.' : `Erro Supabase: ${res.error}`);
  };

  if (!unlocked) {
    return (
      <main id="main-content" className="min-h-screen bg-[#060708] pt-32 pb-24">
        <div className="mx-auto max-w-md px-5">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#9CA29B] hover:text-[#C6FF00]"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar ao portfólio
          </Link>

          <form
            onSubmit={handleUnlock}
            className="corner-ticks border border-[rgba(242,244,240,0.12)] bg-[#0C0D10] p-8"
          >
            <div className="mb-4 flex items-center gap-2 text-[#C6FF00]">
              <Lock className="h-4 w-4" />
              <span className="type-mono-label">PORTFOLIO STUDIO</span>
            </div>
            <h1 className="font-display text-2xl font-medium text-[#F2F4F0]">
              Painel de Gestão de Conteúdo
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-[#9CA29B]">
              Gerencie projetos Lovable, imagens reais, certificados, disponibilidade profissional, links sociais e repositórios em destaque.
            </p>

            {CONFIGURED_PASSCODE ? (
              <div className="mt-6">
                <label
                  htmlFor="studio-passcode"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#9CA29B]"
                >
                  Código de acesso
                </label>
                <input
                  id="studio-passcode"
                  type="password"
                  value={passInput}
                  onChange={(e) => setPassInput(e.target.value)}
                  className="w-full border border-[rgba(242,244,240,0.16)] bg-[#060708] px-4 py-2.5 text-sm text-[#F2F4F0] focus:border-[#C6FF00] focus:outline-none"
                />
                {passError && (
                  <p className="mt-2 font-mono text-[11px] text-[#FF5E5E]">{passError}</p>
                )}
              </div>
            ) : (
              <p className="mt-5 border border-[rgba(198,255,0,0.28)] bg-[rgba(198,255,0,0.05)] p-3 font-mono text-[11px] text-[#C6FF00]">
                Modo local ativo. Para exigir senha em produção, defina VITE_STUDIO_PASSCODE no .env ou proteja via Supabase Auth.
              </p>
            )}

            <button
              type="submit"
              className="mt-6 w-full bg-[#C6FF00] py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#060708] hover:bg-[#D8FF4D]"
            >
              Entrar no Studio
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" className="min-h-screen bg-[#060708] pt-24 pb-24 sm:pt-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(242,244,240,0.1)] pb-6">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#9CA29B] hover:text-[#C6FF00]"
            >
              <ArrowLeft className="h-4 w-4" />
              Ver portfólio
            </Link>
            <h1 className="mt-3 font-display text-3xl font-medium text-[#F2F4F0]">
              Herbert Ishimura // Studio
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {supabaseReady && (
              <button
                type="button"
                onClick={handleSupabaseSync}
                className="inline-flex items-center gap-2 bg-[#C6FF00] px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#060708]"
              >
                <CloudUpload className="h-3.5 w-3.5" />
                Sync Supabase
              </button>
            )}
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-2 border border-[rgba(242,244,240,0.18)] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F2F4F0] hover:border-[#C6FF00] hover:text-[#C6FF00]"
            >
              <Download className="h-3.5 w-3.5" />
              Exportar JSON
            </button>
            <label className="inline-flex cursor-pointer items-center gap-2 border border-[rgba(242,244,240,0.18)] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F2F4F0] hover:border-[#C6FF00] hover:text-[#C6FF00]">
              <Upload className="h-3.5 w-3.5" />
              Importar JSON
              <input type="file" accept="application/json" onChange={handleImportJson} className="hidden" />
            </label>
            <button
              type="button"
              onClick={() => {
                resetToDefaults();
                flash('Configurações restauradas ao padrão.');
              }}
              className="inline-flex items-center gap-2 border border-[rgba(242,244,240,0.14)] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#9CA29B] hover:border-[#FF5E5E] hover:text-[#FF5E5E]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        {notice && (
          <div
            role="status"
            className="mb-6 border border-[rgba(198,255,0,0.45)] bg-[rgba(198,255,0,0.08)] px-4 py-3 font-mono text-xs text-[#C6FF00]"
          >
            {notice}
          </div>
        )}

        {/* Tabs */}
        <div className="mb-8 flex flex-wrap gap-2 border-b border-[rgba(242,244,240,0.09)] pb-4">
          {(
            [
              ['profile', 'Perfil & Contatos'],
              ['projects', `Projetos & Lovable (${data.projects.length})`],
              ['certificates', `Certificados (${data.certificates.length})`],
              ['tools', `Ferramentas (${data.tools.length})`],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] ${
                activeTab === id
                  ? 'border-[#C6FF00] bg-[#C6FF00] font-medium text-[#060708]'
                  : 'border-[rgba(242,244,240,0.14)] text-[#9CA29B] hover:text-[#F2F4F0]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* TAB 1: PROFILE & CONTACTS */}
        {activeTab === 'profile' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="space-y-5 border border-[rgba(242,244,240,0.1)] bg-[#0C0D10] p-6">
              <h2 className="font-display text-xl text-[#F2F4F0]">Identidade &amp; Disponibilidade</h2>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase text-[#9CA29B]">
                  URL da Fotografia Profissional (opcional)
                </label>
                <input
                  type="url"
                  value={data.config.photoUrl}
                  onChange={(e) => updateConfig({ photoUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
                />
              </div>

              <div className="flex items-center justify-between border border-[rgba(242,244,240,0.1)] bg-[#060708] p-4">
                <div>
                  <span className="block font-mono text-xs uppercase text-[#F2F4F0]">
                    Exibir disponibilidade na Hero
                  </span>
                  <span className="text-xs text-[#666C66]">
                    Ative somente quando confirmada.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={data.config.availability.enabled}
                  onChange={(e) =>
                    updateConfig({
                      availability: {
                        ...data.config.availability,
                        enabled: e.target.checked,
                      },
                    })
                  }
                  className="h-5 w-5 accent-[#C6FF00]"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase text-[#9CA29B]">
                  Texto da disponibilidade
                </label>
                <input
                  type="text"
                  value={data.config.availability.label}
                  onChange={(e) =>
                    updateConfig({
                      availability: {
                        ...data.config.availability,
                        label: e.target.value,
                      },
                    })
                  }
                  className="w-full border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase text-[#9CA29B]">
                  Username GitHub
                </label>
                <input
                  type="text"
                  value={data.config.githubUsername}
                  onChange={(e) =>
                    updateConfig({
                      githubUsername: e.target.value,
                      contact: {
                        ...data.config.contact,
                        githubUrl: `https://github.com/${e.target.value}`,
                      },
                    })
                  }
                  className="w-full border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase text-[#9CA29B]">
                  Repositórios GitHub em destaque (separados por vírgula)
                </label>
                <input
                  type="text"
                  value={data.config.featuredGithubRepos.join(', ')}
                  onChange={(e) =>
                    updateConfig({
                      featuredGithubRepos: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="repo-1, repo-2"
                  className="w-full border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
                />
              </div>
            </div>

            <div className="space-y-5 border border-[rgba(242,244,240,0.1)] bg-[#0C0D10] p-6">
              <h2 className="font-display text-xl text-[#F2F4F0]">Canais de Contato &amp; Redes</h2>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase text-[#9CA29B]">
                  E-mail profissional
                </label>
                <input
                  type="email"
                  value={data.config.contact.email}
                  onChange={(e) =>
                    updateConfig({
                      contact: { ...data.config.contact, email: e.target.value },
                    })
                  }
                  placeholder="contato@seudominio.com"
                  className="w-full border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase text-[#9CA29B]">
                  LinkedIn URL
                </label>
                <input
                  type="url"
                  value={data.config.contact.linkedinUrl}
                  onChange={(e) =>
                    updateConfig({
                      contact: { ...data.config.contact, linkedinUrl: e.target.value },
                    })
                  }
                  placeholder="https://linkedin.com/in/..."
                  className="w-full border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase text-[#9CA29B]">
                  Behance URL (opcional)
                </label>
                <input
                  type="url"
                  value={data.config.contact.behanceUrl}
                  onChange={(e) =>
                    updateConfig({
                      contact: { ...data.config.contact, behanceUrl: e.target.value },
                    })
                  }
                  placeholder="https://behance.net/..."
                  className="w-full border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase text-[#9CA29B]">
                  Endpoint do formulário (ex.: Formspree)
                </label>
                <input
                  type="url"
                  value={data.config.contact.endpointUrl}
                  onChange={(e) =>
                    updateConfig({
                      contact: { ...data.config.contact, endpointUrl: e.target.value },
                    })
                  }
                  placeholder="https://formspree.io/f/..."
                  className="w-full border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PROJECTS & LOVABLE */}
        {activeTab === 'projects' && (
          <div className="space-y-8">
            <form
              onSubmit={handleAddProject}
              className="border border-[rgba(242,244,240,0.1)] bg-[#0C0D10] p-6"
            >
              <h2 className="mb-5 font-display text-xl text-[#F2F4F0]">
                Cadastrar projeto Lovable ou Case Study
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <input
                  type="text"
                  required
                  placeholder="Nome do projeto *"
                  value={newProj.title}
                  onChange={(e) => setNewProj((p) => ({ ...p, title: e.target.value }))}
                  className="border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
                />
                <input
                  type="text"
                  placeholder="Subtítulo"
                  value={newProj.subtitle}
                  onChange={(e) => setNewProj((p) => ({ ...p, subtitle: e.target.value }))}
                  className="border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
                />
                <select
                  value={newProj.status}
                  onChange={(e) =>
                    setNewProj((p) => ({ ...p, status: e.target.value as ProjectStatus }))
                  }
                  className="border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
                >
                  <option value="Conceito">Conceito</option>
                  <option value="Em desenvolvimento">Em desenvolvimento</option>
                  <option value="Publicado">Publicado</option>
                </select>
                <select
                  value={newProj.category}
                  onChange={(e) =>
                    setNewProj((p) => ({ ...p, category: e.target.value as ProjectCategory }))
                  }
                  className="border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
                >
                  <option value="Product Design">Product Design</option>
                  <option value="UI UX">UI UX</option>
                  <option value="Development">Development</option>
                  <option value="Experiments">Experiments</option>
                </select>
                <input
                  type="url"
                  placeholder="URL pública Lovable / Demo"
                  value={newProj.lovableUrl}
                  onChange={(e) => setNewProj((p) => ({ ...p, lovableUrl: e.target.value }))}
                  className="border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
                />
                <input
                  type="url"
                  placeholder="URL do repositório GitHub"
                  value={newProj.repoUrl}
                  onChange={(e) => setNewProj((p) => ({ ...p, repoUrl: e.target.value }))}
                  className="border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
                />
                <input
                  type="url"
                  placeholder="URL da imagem real de capa"
                  value={newProj.coverImageUrl}
                  onChange={(e) => setNewProj((p) => ({ ...p, coverImageUrl: e.target.value }))}
                  className="border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
                />
                <input
                  type="text"
                  placeholder="Tecnologias (vírgula: React, Figma, Lovable)"
                  value={newProj.technologies}
                  onChange={(e) => setNewProj((p) => ({ ...p, technologies: e.target.value }))}
                  className="border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0] sm:col-span-2"
                />
              </div>
              <textarea
                rows={2}
                placeholder="Descrição resumida do projeto"
                value={newProj.shortDescription}
                onChange={(e) => setNewProj((p) => ({ ...p, shortDescription: e.target.value }))}
                className="mt-4 w-full border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
              />
              <button
                type="submit"
                className="mt-4 inline-flex items-center gap-2 bg-[#C6FF00] px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#060708]"
              >
                <Plus className="h-4 w-4" />
                Adicionar projeto
              </button>
            </form>

            <div className="space-y-3">
              {data.projects.map((proj) => (
                <div
                  key={proj.id}
                  className="flex flex-col justify-between gap-4 border border-[rgba(242,244,240,0.1)] bg-[#0C0D10] p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="font-display text-lg text-[#F2F4F0]">{proj.title}</h3>
                    <p className="font-mono text-xs text-[#9CA29B]">
                      {proj.status} · {proj.categories.join(', ')}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label={`Status de ${proj.title}`}
                      value={proj.status}
                      onChange={(e) =>
                        upsertProject({ ...proj, status: e.target.value as ProjectStatus })
                      }
                      className="border border-[rgba(242,244,240,0.16)] bg-[#060708] px-2.5 py-1.5 font-mono text-xs text-[#F2F4F0]"
                    >
                      <option value="Conceito">Conceito</option>
                      <option value="Em desenvolvimento">Em desenvolvimento</option>
                      <option value="Publicado">Publicado</option>
                    </select>
                    <input
                      type="url"
                      placeholder="URL demo / Lovable"
                      value={proj.demoUrl || proj.lovableUrl || ''}
                      onChange={(e) =>
                        upsertProject({
                          ...proj,
                          demoUrl: e.target.value || undefined,
                          lovableUrl: e.target.value || undefined,
                        })
                      }
                      className="w-44 border border-[rgba(242,244,240,0.16)] bg-[#060708] px-2.5 py-1.5 font-mono text-xs text-[#F2F4F0]"
                    />
                    <button
                      type="button"
                      onClick={() => deleteProject(proj.id)}
                      aria-label={`Remover ${proj.title}`}
                      className="flex h-8 w-8 items-center justify-center border border-[rgba(242,244,240,0.16)] text-[#9CA29B] hover:border-[#FF5E5E] hover:text-[#FF5E5E]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: CERTIFICATES */}
        {activeTab === 'certificates' && (
          <div className="space-y-8">
            <form
              onSubmit={handleAddCertificate}
              className="border border-[rgba(242,244,240,0.1)] bg-[#0C0D10] p-6"
            >
              <h2 className="mb-5 font-display text-xl text-[#F2F4F0]">
                Adicionar certificado real verificado
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <input
                  type="text"
                  required
                  placeholder="Instituição *"
                  value={newCert.institution}
                  onChange={(e) => setNewCert((c) => ({ ...c, institution: e.target.value }))}
                  className="border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
                />
                <input
                  type="text"
                  required
                  placeholder="Nome do curso / certificação *"
                  value={newCert.courseName}
                  onChange={(e) => setNewCert((c) => ({ ...c, courseName: e.target.value }))}
                  className="border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
                />
                <input
                  type="text"
                  placeholder="Data de conclusão (ex.: Nov 2025)"
                  value={newCert.completionDate}
                  onChange={(e) => setNewCert((c) => ({ ...c, completionDate: e.target.value }))}
                  className="border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
                />
                <input
                  type="text"
                  placeholder="Carga horária (ex.: 40)"
                  value={newCert.workloadHours}
                  onChange={(e) => setNewCert((c) => ({ ...c, workloadHours: e.target.value }))}
                  className="border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
                />
                <input
                  type="text"
                  placeholder="Código de autenticação"
                  value={newCert.authCode}
                  onChange={(e) => setNewCert((c) => ({ ...c, authCode: e.target.value }))}
                  className="border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
                />
                <input
                  type="url"
                  placeholder="Link oficial de verificação"
                  value={newCert.verificationUrl}
                  onChange={(e) => setNewCert((c) => ({ ...c, verificationUrl: e.target.value }))}
                  className="border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
                />
                <input
                  type="url"
                  placeholder="URL da imagem ou PDF do certificado"
                  value={newCert.assetUrl}
                  onChange={(e) => setNewCert((c) => ({ ...c, assetUrl: e.target.value }))}
                  className="border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0] sm:col-span-2"
                />
                <select
                  value={newCert.assetType}
                  onChange={(e) =>
                    setNewCert((c) => ({ ...c, assetType: e.target.value as 'image' | 'pdf' }))
                  }
                  className="border border-[rgba(242,244,240,0.15)] bg-[#060708] px-3.5 py-2.5 text-sm text-[#F2F4F0]"
                >
                  <option value="image">Imagem</option>
                  <option value="pdf">PDF</option>
                </select>
              </div>
              <button
                type="submit"
                className="mt-4 inline-flex items-center gap-2 bg-[#C6FF00] px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#060708]"
              >
                <Save className="h-4 w-4" />
                Salvar certificado
              </button>
            </form>

            {data.certificates.length === 0 ? (
              <p className="text-sm text-[#9CA29B]">
                Nenhum certificado cadastrado ainda.
              </p>
            ) : (
              <div className="space-y-3">
                {data.certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="flex items-center justify-between border border-[rgba(242,244,240,0.1)] bg-[#0C0D10] p-4"
                  >
                    <div>
                      <p className="font-mono text-[11px] uppercase text-[#C6FF00]">
                        {cert.institution}
                      </p>
                      <h3 className="font-display text-lg text-[#F2F4F0]">{cert.courseName}</h3>
                      <p className="font-mono text-xs text-[#9CA29B]">{cert.completionDate}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteCertificate(cert.id)}
                      aria-label={`Excluir ${cert.courseName}`}
                      className="flex h-8 w-8 items-center justify-center border border-[rgba(242,244,240,0.16)] text-[#9CA29B] hover:border-[#FF5E5E] hover:text-[#FF5E5E]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: TOOLS FAMILIARITY */}
        {activeTab === 'tools' && (
          <div className="space-y-3">
            {data.tools.map((tool) => (
              <div
                key={tool.id}
                className="flex flex-col justify-between gap-3 border border-[rgba(242,244,240,0.1)] bg-[#0C0D10] p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="font-display text-base text-[#F2F4F0]">{tool.name}</h3>
                  <p className="text-xs text-[#9CA29B]">{tool.note}</p>
                </div>
                <select
                  aria-label={`Familiaridade em ${tool.name}`}
                  value={tool.familiarity}
                  onChange={(e) => {
                    const level = e.target.value as FamiliarityLevel;
                    setTools(
                      data.tools.map((t) =>
                        t.id === tool.id ? { ...t, familiarity: level } : t
                      )
                    );
                  }}
                  className="border border-[rgba(242,244,240,0.16)] bg-[#060708] px-3 py-1.5 font-mono text-xs text-[#C6FF00]"
                >
                  <option value="Uso contínuo">Uso contínuo</option>
                  <option value="Prática ativa">Prática ativa</option>
                  <option value="Em aprofundamento">Em aprofundamento</option>
                </select>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};
