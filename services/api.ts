import Constants from 'expo-constants';

import { getToken } from './storage';

function resolveBaseUrl() {
  const host = Constants.expoConfig?.hostUri?.split(':')[0];
  return host ? `http://${host}:3000` : 'http://localhost:3000';
}

export const API_BASE_URL = resolveBaseUrl();

type RequestOptions = RequestInit & {
  body?: BodyInit | null;
};

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const token = await getToken();
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    }
  });

  const text = await response.text();
  const payload = text ? JSON.parse(text) : {};

  if (!response.ok) {
    throw new Error(payload.error || 'Erreur API');
  }

  return payload;
}

export const api = {
  login: (body: { email: string; password: string }) =>
    request<{ token: string; user: User }>('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  register: (body: { name: string; email: string; password: string }) =>
    request<{ user: User }>('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  logout: () => request('/auth/logout', { method: 'POST' }),
  me: () => request<User>('/users/me'),
  updateMe: (body: Partial<User> & { password?: string }) =>
    request<User>('/users/me', { method: 'PUT', body: JSON.stringify(body) }),
  stops: (q = '') => request<{ stops: Stop[] }>(`/stops${q ? `?q=${encodeURIComponent(q)}` : ''}`),
  nearestStops: ({ lat, lng, limit = 1 }: { lat: number; lng: number; limit?: number }) =>
    request<{ stops: (Stop & { distanceMeters: number })[] }>(`/stops/nearest?lat=${lat}&lng=${lng}&limit=${limit}`),
  departures: (id: number, limit = 12) => request<{ departures: Departure[] }>(`/stops/${id}/departures?limit=${limit}`),
  lines: (type = '') => request<{ lines: Line[] }>(`/lines${type ? `?type=${type}` : ''}`),
  vehicles: ({ lineId, type }: { lineId?: number | ''; type?: string } = {}) => {
    const params = new URLSearchParams();
    if (lineId) params.set('lineId', String(lineId));
    if (type) params.set('type', type);
    const query = params.toString();
    return request<{ updatedAt: string; vehicles: Vehicle[] }>(`/vehicles${query ? `?${query}` : ''}`);
  },
  journeys: (query: { fromStopId: number; toStopId: number; datetime: string; type: string }) => {
    const params = new URLSearchParams({
      fromStopId: String(query.fromStopId),
      toStopId: String(query.toStopId),
      datetime: query.datetime,
      type: query.type
    });
    return request<{ journeys: Journey[] }>(`/journeys?${params.toString()}`);
  },
  incidents: (query: { lineId?: number; stopId?: number } = {}) => {
    const params = new URLSearchParams();
    if (query.lineId) params.set('lineId', String(query.lineId));
    if (query.stopId) params.set('stopId', String(query.stopId));
    const qs = params.toString();
    return request<{ incidents: Incident[] }>(`/incidents${qs ? `?${qs}` : ''}`);
  }
};

export type User = {
  id: number;
  name: string;
  email: string;
  createdAt?: string;
};

export type Stop = {
  id: number;
  name: string;
  lat: number;
  lng: number;
  lines: number[];
  types: string[];
};

export type Line = {
  id: number;
  name: string;
  type: string;
  color: string;
  from: string;
  to: string;
  stopCount: number;
};

export type Vehicle = {
  id: number;
  lineId: number;
  lineName: string;
  lineColor: string;
  type: string;
  status: string;
  destination: string;
  nextStopName: string;
  occupancy: string;
};

export type Departure = {
  id: number;
  lineName: string;
  lineColor: string;
  type: string;
  destination: string;
  expectedAt: string;
  delayMinutes: number;
  status: string;
};

export type Incident = {
  id: number;
  title: string;
  description: string;
  lineName: string;
  lineColor: string;
  severity: string;
};

export type Journey = {
  id: number;
  totalDurationMinutes: number;
  departureAt: string;
  arrivalAt: string;
  transfers: number;
  legs: {
    order: number;
    lineName: string;
    lineColor: string;
    type: string;
    from: { stopName: string };
    to: { stopName: string };
    departureAt: string;
    arrivalAt: string;
    intermediateStops: { stopName: string; at: string }[];
  }[];
};
