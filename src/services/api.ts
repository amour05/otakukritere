import { AuthUser, LeaderboardResponse } from '../types/game';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const TOKEN_KEY = 'otk_auth_token';

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string | null) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> | undefined),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Erreur API (${res.status})`);
  }
  return data as T;
}

export const api = {
  register: (payload: { username: string; email: string; password: string }) =>
    apiFetch<{ token: string; user: AuthUser }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  login: (payload: { identifier: string; password: string }) =>
    apiFetch<{ token: string; user: AuthUser }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  me: () => apiFetch<{ user: AuthUser }>('/api/auth/me'),

  logout: () =>
    apiFetch<{ ok: boolean }>('/api/auth/logout', {
      method: 'POST',
    }),

  getLeaderboard: (filter: 'global' | 'weekly' = 'global') =>
    apiFetch<LeaderboardResponse>(`/api/leaderboard?filter=${filter}`),

  saveMatch: (payload: {
    mode: string;
    difficulty: string;
    roundCount: number;
    results: Array<{
      playerName: string;
      score: number;
      isWinner: boolean;
      bestStreak: number;
      flashCount: number;
      isPrimaryUser?: boolean;
    }>;
  }) =>
    apiFetch<{ matchId: string; user: AuthUser | null }>('/api/matches', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  createLobby: () =>
    apiFetch<{ lobby: any }>('/api/lobbies', {
      method: 'POST',
    }),

  getLobby: (code: string) => apiFetch<{ lobby: any }>(`/api/lobbies/${encodeURIComponent(code)}`),

  joinLobby: (code: string) =>
    apiFetch<{ lobby: any }>(`/api/lobbies/${encodeURIComponent(code)}/join`, {
      method: 'POST',
    }),

  updateLobby: (code: string, payload: { difficulty?: string; roundCount?: number; status?: string }) =>
    apiFetch<{ lobby: any }>(`/api/lobbies/${encodeURIComponent(code)}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
};
