import { useState, useEffect } from 'react';
import type { FormattedMember } from '../types/patreon';

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:3000';

export function useMembers(token: string | null) {
  const [members, setMembers] = useState<FormattedMember[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;

    setLoading(true);
    fetch(`${API_BASE}/patreon/members`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<FormattedMember[]>;
      })
      .then(setMembers)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Failed to load members');
      })
      .finally(() => setLoading(false));
  }, [token]);

  return { members, loading, error };
}
