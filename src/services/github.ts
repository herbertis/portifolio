import type { GitHubRepo } from '../types/portfolio';

const CACHE_PREFIX = 'hi_gh_repos_v1_';
const CACHE_TTL_MS = 1000 * 60 * 15; // 15 minutes

interface CachedPayload {
  timestamp: number;
  repos: GitHubRepo[];
}

export interface GitHubFetchResult {
  repos: GitHubRepo[];
  error: string | null;
  fromCache: boolean;
}

function stripMarkdown(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#+\s+/gm, '')
    .replace(/[*_`>~-]{1,3}/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchReadmeMeta(
  username: string,
  repoName: string
): Promise<{ hasReadme: boolean; readmeExcerpt?: string }> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(username)}/${encodeURIComponent(repoName)}/readme`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
        },
      }
    );
    if (!res.ok) return { hasReadme: false };
    const data = (await res.json()) as { content?: string; encoding?: string };
    if (!data.content || data.encoding !== 'base64') {
      return { hasReadme: true };
    }
    const decoded = new TextDecoder().decode(
      Uint8Array.from(atob(data.content.replace(/\n/g, '')), (c) => c.charCodeAt(0))
    );
    const cleaned = stripMarkdown(decoded);
    return {
      hasReadme: true,
      readmeExcerpt: cleaned.length > 180 ? `${cleaned.slice(0, 177)}...` : cleaned,
    };
  } catch {
    return { hasReadme: false };
  }
}

export async function fetchPublicGitHubRepos(
  username: string,
  forceRefresh = false
): Promise<GitHubFetchResult> {
  const cleanUser = username.trim();
  if (!cleanUser) {
    return { repos: [], error: 'Informe um username do GitHub válido.', fromCache: false };
  }

  const cacheKey = `${CACHE_PREFIX}${cleanUser.toLowerCase()}`;
  if (!forceRefresh && typeof window !== 'undefined') {
    try {
      const raw = sessionStorage.getItem(cacheKey);
      if (raw) {
        const parsed = JSON.parse(raw) as CachedPayload;
        if (Date.now() - parsed.timestamp < CACHE_TTL_MS) {
          return { repos: parsed.repos, error: null, fromCache: true };
        }
      }
    } catch {
      // ignore cache errors
    }
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(cleanUser)}/repos?sort=updated&per_page=30&type=owner`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
        },
      }
    );

    if (response.status === 404) {
      return {
        repos: [],
        error: `Usuário "${cleanUser}" não encontrado na API pública do GitHub.`,
        fromCache: false,
      };
    }

    if (response.status === 403) {
      return {
        repos: [],
        error: 'Limite temporário da API pública do GitHub atingido. Tente novamente em alguns minutos.',
        fromCache: false,
      };
    }

    if (!response.ok) {
      return {
        repos: [],
        error: `Não foi possível consultar o GitHub (HTTP ${response.status}).`,
        fromCache: false,
      };
    }

    const rawRepos = (await response.json()) as GitHubRepo[];

    // Filter out forks & archived repos by default for clean signal
    const relevant = rawRepos.filter((r) => !r.fork && !r.archived);

    // Enrich top 6 non-fork repos with README presence/excerpt safely
    const enriched = await Promise.all(
      relevant.map(async (repo, idx) => {
        if (idx < 6) {
          const meta = await fetchReadmeMeta(cleanUser, repo.name);
          return { ...repo, ...meta };
        }
        return repo;
      })
    );

    if (typeof window !== 'undefined') {
      try {
        sessionStorage.setItem(
          cacheKey,
          JSON.stringify({ timestamp: Date.now(), repos: enriched } satisfies CachedPayload)
        );
      } catch {
        // ignore quota errors
      }
    }

    return { repos: enriched, error: null, fromCache: false };
  } catch {
    return {
      repos: [],
      error: 'Sem conexão com a API do GitHub neste ambiente.',
      fromCache: false,
    };
  }
}
