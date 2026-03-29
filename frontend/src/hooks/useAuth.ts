import { useState, useEffect } from 'react';
import type { PatreonUser } from '../types/patreon';

const STORAGE_KEY = 'patreon_token';
const API_BASE = (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:3000';

export function useAuth() {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<PatreonUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [accessDenied, setAccessDenied] = useState(false);
  const [creatorUrl, setCreatorUrl] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get('token');
    const errorParam = params.get('error');
    const creatorUrlParam = params.get('creatorUrl');

    let activeToken: string | null;

    if (urlToken) {
      localStorage.setItem(STORAGE_KEY, urlToken);
      activeToken = urlToken;
      setToken(urlToken);
      params.delete('token');
      const newSearch = params.toString();
      window.history.replaceState(
        {},
        '',
        newSearch ? `?${newSearch}` : window.location.pathname,
      );
    } else if (errorParam === 'not_supporter') {
      setAccessDenied(true);
      setCreatorUrl(creatorUrlParam);
      window.history.replaceState({}, '', window.location.pathname);
      setLoading(false);
      return;
    } else {
      activeToken = localStorage.getItem(STORAGE_KEY);
      if (activeToken) setToken(activeToken);
    }

    if (activeToken) {
      fetchUser(activeToken);
    } else {
      setLoading(false);
    }
  }, []);

  async function fetchUser(activeToken: string) {
    try {
      const res = await fetch(`${API_BASE}/patreon/me`, {
        headers: { Authorization: `Bearer ${activeToken}` },
      });
      if (!res.ok) {
        if (res.status === 401) {
          logout();
          return;
        }
        throw new Error(`HTTP ${res.status}`);
      }
      const data = (await res.json()) as PatreonUser;
      // Stale JWT from old format — force re-login
      if (!Array.isArray(data.memberships)) {
        logout();
        return;
      }
      setUser(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load user');
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEY);
    setToken(null);
    setUser(null);
    setLoading(false);
  }

  return { token, user, loading, error, logout, accessDenied, creatorUrl };
}
