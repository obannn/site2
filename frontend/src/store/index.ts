import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// User types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'USER' | 'MENTOR' | 'ADMIN';
}

// Auth Store
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
  updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      login: (user, token) =>
        set({
          user,
          token,
          isAuthenticated: true,
          isLoading: false,
        }),
      logout: () =>
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        }),
      setLoading: (loading) => set({ isLoading: loading }),
      updateUser: (userData) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        })),
    }),
    {
      name: 'auth-storage',
    }
  )
);

// UI Store
interface UIState {
  theme: 'light' | 'dark';
  isSidebarOpen: boolean;
  isMobileMenuOpen: boolean;
  setTheme: (theme: 'light' | 'dark') => void;
  toggleSidebar: () => void;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      theme: 'dark',
      isSidebarOpen: true,
      isMobileMenuOpen: false,
      setTheme: (theme) => set({ theme }),
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
      closeMobileMenu: () => set({ isMobileMenuOpen: false }),
    }),
    {
      name: 'ui-storage',
    }
  )
);

// Filter Store for Mentors
interface FilterState {
  searchQuery: string;
  selectedCategory: string;
  selectedExperience: string;
  priceRange: { min: number; max: number } | null;
  sortBy: 'rating' | 'price_low' | 'price_high' | 'reviews';
  setSearchQuery: (query: string) => void;
  setCategory: (category: string) => void;
  setExperience: (experience: string) => void;
  setPriceRange: (range: { min: number; max: number } | null) => void;
  setSortBy: (sort: 'rating' | 'price_low' | 'price_high' | 'reviews') => void;
  resetFilters: () => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  searchQuery: '',
  selectedCategory: 'all',
  selectedExperience: 'all',
  priceRange: null,
  sortBy: 'rating',
  setSearchQuery: (query) => set({ searchQuery: query }),
  setCategory: (category) => set({ selectedCategory: category }),
  setExperience: (experience) => set({ selectedExperience: experience }),
  setPriceRange: (range) => set({ priceRange: range }),
  setSortBy: (sort) => set({ sortBy: sort }),
  resetFilters: () =>
    set({
      searchQuery: '',
      selectedCategory: 'all',
      selectedExperience: 'all',
      priceRange: null,
      sortBy: 'rating',
    }),
}));

// Booking Store
interface BookingState {
  selectedMentor: string | null;
  selectedService: string | null;
  selectedDate: Date | null;
  selectedTime: string | null;
  setSelectedMentor: (mentorId: string | null) => void;
  setSelectedService: (serviceId: string | null) => void;
  setSelectedDate: (date: Date | null) => void;
  setSelectedTime: (time: string | null) => void;
  resetBooking: () => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  selectedMentor: null,
  selectedService: null,
  selectedDate: null,
  selectedTime: null,
  setSelectedMentor: (mentorId) => set({ selectedMentor: mentorId }),
  setSelectedService: (serviceId) => set({ selectedService: serviceId }),
  setSelectedDate: (date) => set({ selectedDate: date }),
  setSelectedTime: (time) => set({ selectedTime: time }),
  resetBooking: () =>
    set({
      selectedMentor: null,
      selectedService: null,
      selectedDate: null,
      selectedTime: null,
    }),
}));

// Notification Store
interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
}

interface NotificationState {
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id'>) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [],
  addNotification: (notification) => {
    const id = Math.random().toString(36).substr(2, 9);
    set((state) => ({
      notifications: [...state.notifications, { ...notification, id }],
    }));
    // Auto remove after duration (default 5s)
    setTimeout(() => {
      set((state) => ({
        notifications: state.notifications.filter((n) => n.id !== id),
      }));
    }, notification.duration || 5000);
  },
  removeNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),
  clearNotifications: () => set({ notifications: [] }),
}));
