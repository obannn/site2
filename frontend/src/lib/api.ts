import { useAuthStore } from '@/store';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

interface RequestConfig extends RequestInit {
  data?: unknown;
}

interface ApiResponse<T> {
  data: T;
  message?: string;
  statusCode: number;
}

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    config: RequestConfig = {}
  ): Promise<T> {
    const { data, ...customConfig } = config;
    const token = useAuthStore.getState().token;

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const requestConfig: RequestInit = {
      ...customConfig,
      headers: {
        ...headers,
        ...customConfig.headers,
      },
    };

    if (data) {
      requestConfig.body = JSON.stringify(data);
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, requestConfig);

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new ApiError(
        errorData?.message || 'An error occurred',
        response.status,
        errorData
      );
    }

    return response.json();
  }

  async get<T>(endpoint: string, config?: RequestConfig): Promise<T> {
    return this.request<T>(endpoint, { ...config, method: 'GET' });
  }

  async post<T>(
    endpoint: string,
    data?: unknown,
    config?: RequestConfig
  ): Promise<T> {
    return this.request<T>(endpoint, { ...config, method: 'POST', data });
  }

  async put<T>(
    endpoint: string,
    data?: unknown,
    config?: RequestConfig
  ): Promise<T> {
    return this.request<T>(endpoint, { ...config, method: 'PUT', data });
  }

  async patch<T>(
    endpoint: string,
    data?: unknown,
    config?: RequestConfig
  ): Promise<T> {
    return this.request<T>(endpoint, { ...config, method: 'PATCH', data });
  }

  async delete<T>(endpoint: string, config?: RequestConfig): Promise<T> {
    return this.request<T>(endpoint, { ...config, method: 'DELETE' });
  }
}

class ApiError extends Error {
  status: number;
  data: unknown;

  constructor(message: string, status: number, data?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

export const api = new ApiClient(API_URL);

// Auth API
export const authApi = {
  login: (email: string, password: string) =>
    api.post<{ accessToken: string; user: unknown }>('/auth/login', {
      email,
      password,
    }),

  register: (data: { name: string; email: string; password: string }) =>
    api.post<{ accessToken: string; user: unknown }>('/auth/register', data),

  logout: () => api.post('/auth/logout'),

  me: () => api.get<{ user: unknown }>('/auth/me'),

  refreshToken: () =>
    api.post<{ accessToken: string }>('/auth/refresh'),
};

// Mentors API
export const mentorsApi = {
  getAll: (params?: {
    page?: number;
    limit?: number;
    category?: string;
    search?: string;
    sortBy?: string;
  }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          searchParams.append(key, String(value));
        }
      });
    }
    const query = searchParams.toString();
    return api.get<{ mentors: unknown[]; total: number; pages: number }>(
      `/mentors${query ? `?${query}` : ''}`
    );
  },

  getById: (id: string) => api.get<{ mentor: unknown }>(`/mentors/${id}`),

  getFeatured: () => api.get<{ mentors: unknown[] }>('/mentors/featured'),

  getReviews: (id: string, page = 1) =>
    api.get<{ reviews: unknown[]; total: number }>(
      `/mentors/${id}/reviews?page=${page}`
    ),
};

// Bookings API
export const bookingsApi = {
  create: (data: {
    mentorId: string;
    serviceId: string;
    date: string;
    time: string;
  }) => api.post<{ booking: unknown }>('/bookings', data),

  getMyBookings: () => api.get<{ bookings: unknown[] }>('/bookings/me'),

  getById: (id: string) => api.get<{ booking: unknown }>(`/bookings/${id}`),

  cancel: (id: string) => api.post(`/bookings/${id}/cancel`),

  reschedule: (id: string, data: { date: string; time: string }) =>
    api.post(`/bookings/${id}/reschedule`, data),
};

// Categories API
export const categoriesApi = {
  getAll: () => api.get<{ categories: unknown[] }>('/categories'),
};

// Reviews API
export const reviewsApi = {
  create: (data: { bookingId: string; rating: number; comment: string }) =>
    api.post<{ review: unknown }>('/reviews', data),

  getByMentor: (mentorId: string, page = 1) =>
    api.get<{ reviews: unknown[]; total: number }>(
      `/reviews/mentor/${mentorId}?page=${page}`
    ),
};

// User API
export const userApi = {
  getProfile: () => api.get<{ user: unknown }>('/users/profile'),

  updateProfile: (data: {
    name?: string;
    avatar?: string;
    bio?: string;
  }) => api.patch<{ user: unknown }>('/users/profile', data),

  changePassword: (data: { currentPassword: string; newPassword: string }) =>
    api.post('/users/change-password', data),
};

export { ApiError };
