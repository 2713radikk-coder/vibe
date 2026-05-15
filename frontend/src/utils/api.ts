import type { Vibe, Place, Event } from '../types';

const API_URL = '/api';

async function fetchJSON<T>(url: string): Promise<T> {
  const res = await fetch(`${API_URL}${url}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json() as Promise<T>;
}

export const api = {
  vibes: {
    list: () => fetchJSON<Vibe[]>('/vibes'),
    get: (id: string) => fetchJSON<Vibe>(`/vibes/${id}`),
  },
  places: {
    list: (params?: Record<string, string>) => {
      const qs = params ? '?' + new URLSearchParams(params).toString() : '';
      return fetchJSON<Place[]>(`/places${qs}`);
    },
    get: (id: string) => fetchJSON<Place>(`/places/${id}`),
  },
  events: {
    list: (params?: Record<string, string>) => {
      const qs = params ? '?' + new URLSearchParams(params).toString() : '';
      return fetchJSON<Event[]>(`/events${qs}`);
    },
    get: (id: string) => fetchJSON<Event>(`/events/${id}`),
  },
};
