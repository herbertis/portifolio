export type ProjectCategory =
  | 'Product Design'
  | 'UI UX'
  | 'Development'
  | 'Experiments';

export type ProjectStatus = 'Conceito' | 'Em desenvolvimento' | 'Publicado';

export type ProjectSource = 'curated' | 'lovable' | 'github';

export type ArtworkVariant =
  | 'travel'
  | 'japanese-delivery'
  | 'digital-banking'
  | 'dragons-gym'
  | 'xiaomi-linx'
  | 'urban-development'
  | 'minimal-system';

export interface ProjectCaseStudy {
  context: string;
  problemOrOpportunity: string;
  objective: string;
  creativeProcess: string;
  uxStrategy: string;
  artDirection: string;
  solution: string;
  outcome?: string;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  categories: ProjectCategory[];
  status: ProjectStatus;
  source: ProjectSource;
  featured: boolean;
  year?: string;
  technologies: string[];
  accentTint?: string;
  artworkVariant: ArtworkVariant;
  coverImageUrl?: string;
  galleryImages?: { url: string; caption: string }[];
  demoUrl?: string;
  lovableUrl?: string;
  repoUrl?: string;
  caseStudy: ProjectCaseStudy;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  updated_at: string;
  default_branch: string;
  hasReadme?: boolean;
  readmeExcerpt?: string;
}

export type ToolCategoryId =
  | 'design-product'
  | 'development'
  | 'ai-creative'
  | 'engineering-workflow';

export type FamiliarityLevel =
  | 'Uso contínuo'
  | 'Prática ativa'
  | 'Em aprofundamento';

export interface ToolItem {
  id: string;
  name: string;
  category: ToolCategoryId;
  familiarity: FamiliarityLevel;
  note: string;
  iconKey: string;
}

export interface AcademicEducation {
  id: string;
  level: string;
  title: string;
  institution?: string;
  status: 'Concluído' | 'Em andamento';
  pillar: 'Tecnologia' | 'Design' | 'Engenharia';
  summary: string;
}

export interface CertificateItem {
  id: string;
  institution: string;
  courseName: string;
  completionDate: string;
  workloadHours?: string;
  authCode?: string;
  verificationUrl?: string;
  assetUrl?: string;
  assetType?: 'image' | 'pdf';
  category?: string;
}

export interface SiteConfig {
  fullName: string;
  displayName: string;
  positioning: string;
  location: string;
  photoUrl: string;
  availability: {
    enabled: boolean;
    label: string;
  };
  githubUsername: string;
  featuredGithubRepos: string[];
  contact: {
    email: string;
    linkedinUrl: string;
    githubUrl: string;
    behanceUrl: string;
    endpointUrl: string;
  };
}

export interface PortfolioStoreData {
  config: SiteConfig;
  projects: PortfolioProject[];
  tools: ToolItem[];
  education: AcademicEducation[];
  certificates: CertificateItem[];
}
