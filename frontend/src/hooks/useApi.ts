'use client';

import { useState, useCallback } from 'react';
import { useAuthStore, useNotificationStore } from '@/store';
import { authApi, mentorsApi, bookingsApi, ApiError } from '@/lib/api';
import type { User } from '@/store';

// useAuth hook
export function useAuth() {
  const [isLoading, setIsLoading] = useState(false);
  const { user, isAuthenticated, login: storeLogin, logout: storeLogout } = useAuthStore();
  const { addNotification } = useNotificationStore();

  const login = useCallback(
    async (email: string, password: string) => {
      setIsLoading(true);
      try {
        const response = await authApi.login(email, password);
        storeLogin(response.user as User, response.accessToken);
        addNotification({
          type: 'success',
          title: 'Добро пожаловать!',
          message: 'Вы успешно вошли в систему',
        });
        return response;
      } catch (error) {
        const message = error instanceof ApiError ? error.message : 'Ошибка входа';
        addNotification({
          type: 'error',
          title: 'Ошибка входа',
          message,
        });
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [storeLogin, addNotification]
  );

  const register = useCallback(
    async (name: string, email: string, password: string) => {
      setIsLoading(true);
      try {
        const response = await authApi.register({ name, email, password });
        storeLogin(response.user as User, response.accessToken);
        addNotification({
          type: 'success',
          title: 'Регистрация успешна!',
          message: 'Добро пожаловать в MentorHub',
        });
        return response;
      } catch (error) {
        const message = error instanceof ApiError ? error.message : 'Ошибка регистрации';
        addNotification({
          type: 'error',
          title: 'Ошибка регистрации',
          message,
        });
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [storeLogin, addNotification]
  );

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch {
      // Ignore logout errors
    } finally {
      storeLogout();
      addNotification({
        type: 'info',
        title: 'До свидания!',
        message: 'Вы вышли из системы',
      });
    }
  }, [storeLogout, addNotification]);

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
  };
}

// useMentors hook
export function useMentors(initialParams?: {
  page?: number;
  limit?: number;
  category?: string;
  search?: string;
}) {
  const [mentors, setMentors] = useState<unknown[]>([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchMentors = useCallback(async (params?: typeof initialParams) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await mentorsApi.getAll(params);
      setMentors(response.mentors);
      setTotal(response.total);
      setPages(response.pages);
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'Ошибка загрузки менторов';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    mentors,
    total,
    pages,
    isLoading,
    error,
    fetchMentors,
  };
}

// useMentor hook
export function useMentor(id: string) {
  const [mentor, setMentor] = useState<unknown | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchMentor = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await mentorsApi.getById(id);
      setMentor(response.mentor);
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'Ошибка загрузки ментора';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  return {
    mentor,
    isLoading,
    error,
    fetchMentor,
  };
}

// useBookings hook
export function useBookings() {
  const [bookings, setBookings] = useState<unknown[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { addNotification } = useNotificationStore();

  const fetchBookings = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await bookingsApi.getMyBookings();
      setBookings(response.bookings);
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'Ошибка загрузки бронирований';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createBooking = useCallback(
    async (data: {
      mentorId: string;
      serviceId: string;
      date: string;
      time: string;
    }) => {
      setIsLoading(true);
      try {
        const response = await bookingsApi.create(data);
        addNotification({
          type: 'success',
          title: 'Бронирование создано!',
          message: 'Ожидайте подтверждения от ментора',
        });
        await fetchBookings();
        return response;
      } catch (err) {
        const message = err instanceof ApiError ? err.message : 'Ошибка бронирования';
        addNotification({
          type: 'error',
          title: 'Ошибка бронирования',
          message,
        });
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [fetchBookings, addNotification]
  );

  const cancelBooking = useCallback(
    async (id: string) => {
      setIsLoading(true);
      try {
        await bookingsApi.cancel(id);
        addNotification({
          type: 'info',
          title: 'Бронирование отменено',
        });
        await fetchBookings();
      } catch (err) {
        const message = err instanceof ApiError ? err.message : 'Ошибка отмены';
        addNotification({
          type: 'error',
          title: 'Ошибка отмены',
          message,
        });
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [fetchBookings, addNotification]
  );

  return {
    bookings,
    isLoading,
    error,
    fetchBookings,
    createBooking,
    cancelBooking,
  };
}

// useFeaturedMentors hook
export function useFeaturedMentors() {
  const [mentors, setMentors] = useState<unknown[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchFeaturedMentors = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await mentorsApi.getFeatured();
      setMentors(response.mentors);
    } catch (err) {
      const message = err instanceof ApiError ? err.message : 'Ошибка загрузки';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    mentors,
    isLoading,
    error,
    fetchFeaturedMentors,
  };
}
