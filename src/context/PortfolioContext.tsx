import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { DEFAULT_PORTFOLIO_DATA } from '../data/defaultData';
import type {
  CertificateItem,
  PortfolioProject,
  PortfolioStoreData,
  SiteConfig,
  ToolItem,
} from '../types/portfolio';
import {
  isSupabaseConfigured,
  loadPortfolioFromSupabase,
  savePortfolioToSupabase,
} from '../lib/supabase';

const STORAGE_KEY = 'hi_portfolio_store_v1';

interface PortfolioContextValue {
  data: PortfolioStoreData;
  updateConfig: (patch: Partial<SiteConfig>) => void;
  setProjects: (projects: PortfolioProject[]) => void;
  upsertProject: (project: PortfolioProject) => void;
  deleteProject: (id: string) => void;
  setCertificates: (certs: CertificateItem[]) => void;
  upsertCertificate: (cert: CertificateItem) => void;
  deleteCertificate: (id: string) => void;
  setTools: (tools: ToolItem[]) => void;
  importData: (next: PortfolioStoreData) => void;
  resetToDefaults: () => void;
  syncToSupabase: () => Promise<{ ok: boolean; error?: string }>;
  supabaseReady: boolean;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function loadInitialData(): PortfolioStoreData {
  if (typeof window === 'undefined') return DEFAULT_PORTFOLIO_DATA;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw) as Partial<PortfolioStoreData>;
    return {
      config: {
        ...DEFAULT_PORTFOLIO_DATA.config,
        ...parsed.config,
        availability: {
          ...DEFAULT_PORTFOLIO_DATA.config.availability,
          ...parsed.config?.availability,
        },
        contact: {
          ...DEFAULT_PORTFOLIO_DATA.config.contact,
          ...parsed.config?.contact,
        },
      },
      projects: parsed.projects ?? DEFAULT_PORTFOLIO_DATA.projects,
      tools: parsed.tools ?? DEFAULT_PORTFOLIO_DATA.tools,
      education: parsed.education ?? DEFAULT_PORTFOLIO_DATA.education,
      certificates: parsed.certificates ?? DEFAULT_PORTFOLIO_DATA.certificates,
    };
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<PortfolioStoreData>(loadInitialData);

  // Persist local edits
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore storage quota issues
    }
  }, [data]);

  // Hydrate from Supabase if configured
  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let active = true;
    loadPortfolioFromSupabase().then((remote) => {
      if (!active || !remote) return;
      setData((prev) => ({
        ...prev,
        ...remote,
        config: {
          ...prev.config,
          ...remote.config,
          availability: {
            ...prev.config.availability,
            ...remote.config?.availability,
          },
          contact: {
            ...prev.config.contact,
            ...remote.config?.contact,
          },
        },
      }));
    });
    return () => {
      active = false;
    };
  }, []);

  const updateConfig = useCallback((patch: Partial<SiteConfig>) => {
    setData((prev) => ({
      ...prev,
      config: {
        ...prev.config,
        ...patch,
        availability: patch.availability
          ? { ...prev.config.availability, ...patch.availability }
          : prev.config.availability,
        contact: patch.contact
          ? { ...prev.config.contact, ...patch.contact }
          : prev.config.contact,
      },
    }));
  }, []);

  const setProjects = useCallback((projects: PortfolioProject[]) => {
    setData((prev) => ({ ...prev, projects }));
  }, []);

  const upsertProject = useCallback((project: PortfolioProject) => {
    setData((prev) => {
      const exists = prev.projects.some((p) => p.id === project.id);
      return {
        ...prev,
        projects: exists
          ? prev.projects.map((p) => (p.id === project.id ? project : p))
          : [project, ...prev.projects],
      };
    });
  }, []);

  const deleteProject = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  }, []);

  const setCertificates = useCallback((certificates: CertificateItem[]) => {
    setData((prev) => ({ ...prev, certificates }));
  }, []);

  const upsertCertificate = useCallback((cert: CertificateItem) => {
    setData((prev) => {
      const exists = prev.certificates.some((c) => c.id === cert.id);
      return {
        ...prev,
        certificates: exists
          ? prev.certificates.map((c) => (c.id === cert.id ? cert : c))
          : [cert, ...prev.certificates],
      };
    });
  }, []);

  const deleteCertificate = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      certificates: prev.certificates.filter((c) => c.id !== id),
    }));
  }, []);

  const setTools = useCallback((tools: ToolItem[]) => {
    setData((prev) => ({ ...prev, tools }));
  }, []);

  const importData = useCallback((next: PortfolioStoreData) => {
    setData(next);
  }, []);

  const resetToDefaults = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setData(DEFAULT_PORTFOLIO_DATA);
  }, []);

  const syncToSupabase = useCallback(async () => {
    return savePortfolioToSupabase(data);
  }, [data]);

  return (
    <PortfolioContext.Provider
      value={{
        data,
        updateConfig,
        setProjects,
        upsertProject,
        deleteProject,
        setCertificates,
        upsertCertificate,
        deleteCertificate,
        setTools,
        importData,
        resetToDefaults,
        syncToSupabase,
        supabaseReady: isSupabaseConfigured,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used within PortfolioProvider');
  return ctx;
}
