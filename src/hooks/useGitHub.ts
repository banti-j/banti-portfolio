// src/hooks/useGitHub.ts
import { useState, useEffect } from 'react';
import type { GitHubUser, GitHubRepo } from '../types';

const GITHUB_USERNAME = 'banti-j';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface GitHubState {
  user: GitHubUser | null;
  repos: GitHubRepo[];
  loading: boolean;
  error: string | null;
  rateLimit: boolean;
}

const cache = new Map<string, { data: unknown; timestamp: number }>();

async function fetchWithCache<T>(url: string): Promise<T> {
  const cached = cache.get(url);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data as T;
  }

  const response = await fetch(url, {
    headers: { 'Accept': 'application/vnd.github.v3+json' },
  });

  if (response.status === 403) {
    throw new Error('rate_limited');
  }

  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status}`);
  }

  const data = await response.json();
  cache.set(url, { data, timestamp: Date.now() });
  return data;
}

export function useGitHub() {
  const [state, setState] = useState<GitHubState>({
    user: null,
    repos: [],
    loading: true,
    error: null,
    rateLimit: false,
  });

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      try {
        const [user, repos] = await Promise.all([
          fetchWithCache<GitHubUser>(`https://api.github.com/users/${GITHUB_USERNAME}`),
          fetchWithCache<GitHubRepo[]>(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=20&type=owner`
          ),
        ]);

        if (!cancelled) {
          setState({
            user,
            repos: repos.filter(r => !r.fork),
            loading: false,
            error: null,
            rateLimit: false,
          });
        }
      } catch (err) {
        if (!cancelled) {
          const isRateLimit = err instanceof Error && err.message === 'rate_limited';
          setState(prev => ({
            ...prev,
            loading: false,
            error: isRateLimit ? null : 'Failed to load GitHub data',
            rateLimit: isRateLimit,
          }));
        }
      }
    }

    fetchData();
    return () => { cancelled = true; };
  }, []);

  return state;
}
