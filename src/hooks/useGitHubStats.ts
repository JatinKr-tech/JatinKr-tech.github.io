import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

export interface LiveRepoMeta {
  name: string;
  stargazers_count: number;
  language: string | null;
  pushed_at: string;
  description: string | null;
}

interface GitHubCachePayload {
  fetchedAt: number;
  publicRepos: number;
  repos: Record<string, LiveRepoMeta>;
}

const CACHE_KEY = 'jk-gh-stats-v1';
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

export function useGitHubStats() {
  const [data, setData] = useState<{
    publicRepos: number | null;
    repos: Record<string, LiveRepoMeta>;
    source: 'static' | 'live';
  }>({
    publicRepos: null,
    repos: {},
    source: 'static',
  });

  useEffect(() => {
    let cancelled = false;

    const applyPayload = (payload: GitHubCachePayload) => {
      if (cancelled) return;
      setData({
        publicRepos: payload.publicRepos,
        repos: payload.repos,
        source: 'live',
      });
    };

    try {
      const raw = window.localStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as GitHubCachePayload;
        if (Date.now() - parsed.fetchedAt < CACHE_TTL_MS) {
          applyPayload(parsed);
          return;
        }
      }
    } catch {
      // ignore malformed cache
    }

    const controller = new AbortController();

    fetch(`https://api.github.com/users/${PROFILE.githubHandle}/repos?per_page=30&sort=pushed`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((reposJson: unknown) => {
        if (!Array.isArray(reposJson) || cancelled) return;
        const repos: Record<string, LiveRepoMeta> = {};
        for (const item of reposJson) {
          if (item && typeof item === 'object' && 'name' in item && typeof item.name === 'string') {
            repos[item.name.toLowerCase()] = {
              name: item.name,
              stargazers_count: Number((item as Record<string, unknown>).stargazers_count ?? 0),
              language:
                typeof (item as Record<string, unknown>).language === 'string'
                  ? ((item as Record<string, unknown>).language as string)
                  : null,
              pushed_at:
                typeof (item as Record<string, unknown>).pushed_at === 'string'
                  ? ((item as Record<string, unknown>).pushed_at as string)
                  : '',
              description:
                typeof (item as Record<string, unknown>).description === 'string'
                  ? ((item as Record<string, unknown>).description as string)
                  : null,
            };
          }
        }
        const payload: GitHubCachePayload = {
          fetchedAt: Date.now(),
          publicRepos: reposJson.length,
          repos,
        };
        try {
          window.localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
        } catch {
          // ignore quota errors
        }
        applyPayload(payload);
      })
      .catch(() => {
        // Silent graceful fallback to resume-verified static data
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  return data;
}
