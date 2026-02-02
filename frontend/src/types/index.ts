/**
 * Типы данных для платформы менторства
 * 
 * Строгая типизация TypeScript для предотвращения ошибок
 */

// === USER TYPES ===
export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  avatar?: string
  role: UserRole
  createdAt: Date
  updatedAt: Date
}

export type UserRole = 'student' | 'mentor' | 'admin'

// === MENTOR TYPES ===
export interface Mentor {
  id: string
  userId: string
  user: User
  title: string
  company: string
  bio: string
  hourlyRate: number
  rating: number
  reviewsCount: number
  lessonsCount: number
  skills: Skill[]
  categories: Category[]
  availability: Availability[]
  isVerified: boolean
  isFeatured: boolean
  createdAt: Date
  updatedAt: Date
}

export interface MentorCard {
  id: string
  name: string
  initials: string
  role: string
  company: string
  rating: number
  reviewsCount: number
  hourlyRate: number
  skills: string[]
  lessonsCount: number
  gradient: string
}

// === SKILL TYPES ===
export interface Skill {
  id: string
  name: string
  slug: string
  categoryId: string
}

// === CATEGORY TYPES ===
export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  icon?: string
  mentorsCount: number
  skills: Skill[]
}

// === BOOKING TYPES ===
export interface Booking {
  id: string
  studentId: string
  mentorId: string
  status: BookingStatus
  startTime: Date
  endTime: Date
  price: number
  notes?: string
  createdAt: Date
  updatedAt: Date
}

export type BookingStatus = 
  | 'pending'
  | 'confirmed'
  | 'completed'
  | 'cancelled'
  | 'no_show'

// === REVIEW TYPES ===
export interface Review {
  id: string
  bookingId: string
  studentId: string
  mentorId: string
  rating: number
  text: string
  isPublic: boolean
  createdAt: Date
}

// === AVAILABILITY TYPES ===
export interface Availability {
  id: string
  mentorId: string
  dayOfWeek: number // 0-6, где 0 - воскресенье
  startTime: string // "09:00"
  endTime: string // "18:00"
}

// === API RESPONSE TYPES ===
export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
  errors?: ApiError[]
}

export interface ApiError {
  field?: string
  message: string
  code: string
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    total: number
    page: number
    perPage: number
    totalPages: number
  }
}

// === FILTER TYPES ===
export interface MentorFilters {
  search?: string
  categoryIds?: string[]
  skillIds?: string[]
  minPrice?: number
  maxPrice?: number
  minRating?: number
  sortBy?: MentorSortOption
  page?: number
  perPage?: number
}

export type MentorSortOption = 
  | 'rating_desc'
  | 'rating_asc'
  | 'price_asc'
  | 'price_desc'
  | 'reviews_desc'
  | 'lessons_desc'

// === FORM TYPES ===
export interface ContactFormData {
  name: string
  email: string
  phone?: string
  message: string
}

export interface BookingFormData {
  mentorId: string
  date: Date
  timeSlot: string
  notes?: string
}

// === NOTIFICATION TYPES ===
export interface Notification {
  id: string
  userId: string
  type: NotificationType
  title: string
  message: string
  isRead: boolean
  createdAt: Date
}

export type NotificationType = 
  | 'booking_confirmed'
  | 'booking_cancelled'
  | 'new_review'
  | 'payment_received'
  | 'reminder'
  | 'system'
