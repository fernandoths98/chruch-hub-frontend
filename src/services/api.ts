import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';

export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - attach token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor - handle 401
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// AUTH
export const authService = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  register: (data: any) =>
    api.post('/auth/register', data),
  logout: () =>
    api.post('/auth/logout'),
  me: () =>
    api.get('/auth/me'),
};

// MEMBERS
export const membersService = {
  getAll: (params?: any) =>
    api.get('/members', { params }),
  getOne: (id: string) =>
    api.get(`/members/${id}`),
  create: (data: any) =>
    api.post('/members', data),
  update: (id: string, data: any) =>
    api.patch(`/members/${id}`, data),
  delete: (id: string) =>
    api.delete(`/members/${id}`),
  import: (file: File) => {
    const form = new FormData();
    form.append('file', file);
    return api.post('/members/import', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  export: () =>
    api.get('/members/export', { responseType: 'blob' }),
};

// SONGS
export const songsService = {
  getAll: (params?: any) =>
    api.get('/songs', { params }),
  getOne: (id: string) =>
    api.get(`/songs/${id}`),
  create: (data: FormData) =>
    api.post('/songs', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  update: (id: string, data: any) =>
    api.patch(`/songs/${id}`, data),
  delete: (id: string) =>
    api.delete(`/songs/${id}`),
};

// PLAYLISTS
export const playlistsService = {
  getAll: () =>
    api.get('/playlists'),
  getOne: (id: string) =>
    api.get(`/playlists/${id}`),
  create: (data: any) =>
    api.post('/playlists', data),
  update: (id: string, data: any) =>
    api.patch(`/playlists/${id}`, data),
  delete: (id: string) =>
    api.delete(`/playlists/${id}`),
  addSong: (id: string, songId: string) =>
    api.post(`/playlists/${id}/songs`, { songId }),
  removeSong: (id: string, songId: string) =>
    api.delete(`/playlists/${id}/songs/${songId}`),
};

// ANNOUNCEMENTS
export const announcementsService = {
  getAll: (params?: any) =>
    api.get('/announcements', { params }),
  getOne: (id: string) =>
    api.get(`/announcements/${id}`),
  create: (data: any) =>
    api.post('/announcements', data),
  update: (id: string, data: any) =>
    api.patch(`/announcements/${id}`, data),
  delete: (id: string) =>
    api.delete(`/announcements/${id}`),
};

// SERVICES
export const servicesService = {
  getAll: () =>
    api.get('/services'),
  create: (data: any) =>
    api.post('/services', data),
  update: (id: string, data: any) =>
    api.patch(`/services/${id}`, data),
  delete: (id: string) =>
    api.delete(`/services/${id}`),
};

// DONATIONS
export const donationsService = {
  getAll: (params?: any) =>
    api.get('/donations', { params }),
  create: (data: any) =>
    api.post('/donations', data),
  getStats: () =>
    api.get('/donations/stats'),
};

// SERVANTS
export const servantsService = {
  getAll: () =>
    api.get('/servants'),
  create: (data: any) =>
    api.post('/servants', data),
  delete: (id: string) =>
    api.delete(`/servants/${id}`),
};

// GALLERY
export const galleryService = {
  getAll: (params?: any) =>
    api.get('/gallery', { params }),
  create: (data: FormData) =>
    api.post('/gallery', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  delete: (id: string) =>
    api.delete(`/gallery/${id}`),
};

// ANALYTICS
export const analyticsService = {
  getDashboard: () =>
    api.get('/analytics/dashboard'),
  getMembers: () =>
    api.get('/analytics/members'),
  getDonations: () =>
    api.get('/analytics/donations'),
};
