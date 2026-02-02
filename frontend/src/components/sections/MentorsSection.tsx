'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import { Star, ArrowRight, Building2, Clock } from 'lucide-react'

// Мок-данные менторов (в реальном приложении - из API)
const mentors = [
  {
    id: '1',
    name: 'Алексей Козлов',
    initials: 'АК',
    role: 'Senior Frontend Developer',
    company: 'Яндекс',
    rating: 4.98,
    reviewsCount: 127,
    hourlyRate: 2500,
    skills: ['React', 'TypeScript', 'Next.js'],
    lessonsCount: 450,
    gradient: 'from-primary-400 to-primary-600',
  },
  {
    id: '2',
    name: 'Мария Иванова',
    initials: 'МИ',
    role: 'Product Manager',
    company: 'Авито',
    rating: 4.95,
    reviewsCount: 89,
    hourlyRate: 3000,
    skills: ['Product Strategy', 'A/B Testing', 'Analytics'],
    lessonsCount: 320,
    gradient: 'from-secondary-400 to-secondary-600',
  },
  {
    id: '3',
    name: 'Дмитрий Петров',
    initials: 'ДП',
    role: 'Data Scientist',
    company: 'Сбер',
    rating: 4.92,
    reviewsCount: 156,
    hourlyRate: 3500,
    skills: ['Python', 'ML', 'Deep Learning'],
    lessonsCount: 580,
    gradient: 'from-accent-400 to-accent-600',
  },
  {
    id: '4',
    name: 'Анна Сидорова',
    initials: 'АС',
    role: 'UX/UI Designer',
    company: 'VK',
    rating: 4.97,
    reviewsCount: 203,
    hourlyRate: 2800,
    skills: ['Figma', 'UX Research', 'Design Systems'],
    lessonsCount: 410,
    gradient: 'from-success-400 to-success-600',
  },
]

/**
 * Mentors Section - Solvery inspired cards
 * 
 * Карточки менторов с ключевой информацией:
 * - Фото/аватар, имя, должность, компания
 * - Рейтинг и количество отзывов
 * - Навыки (теги)
 * - Цена и CTA
 */
export function MentorsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-20 lg:py-28" ref={ref}>
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="section-title mb-4">
            Найдите своего ментора среди{' '}
            <span className="gradient-text">850+ специалистов</span>
          </h2>
          <p className="text-lg text-surface-600 dark:text-surface-400 max-w-2xl mx-auto">
            Эксперты из ведущих IT-компаний готовы поделиться опытом и помочь 
            в достижении ваших карьерных целей
          </p>
        </motion.div>

        {/* Mentors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mentors.map((mentor, index) => (
            <motion.div
              key={mentor.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={`/mentors/${mentor.id}`} className="block group">
                <div className="mentor-card h-full">
                  {/* Avatar & Info */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${mentor.gradient} flex items-center justify-center text-white text-lg font-bold shrink-0 transition-transform duration-300 group-hover:scale-110`}>
                      {mentor.initials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-surface-900 dark:text-white truncate group-hover:text-primary-500 transition-colors">
                        {mentor.name}
                      </h3>
                      <p className="text-sm text-surface-600 dark:text-surface-400 truncate">
                        {mentor.role}
                      </p>
                      <div className="flex items-center gap-1 text-sm text-primary-500 mt-0.5">
                        <Building2 className="w-3.5 h-3.5" />
                        {mentor.company}
                      </div>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-surface-900 dark:text-white">
                        {mentor.rating}
                      </span>
                    </div>
                    <span className="text-sm text-surface-500">
                      ({mentor.reviewsCount} отзывов)
                    </span>
                    <span className="text-surface-300 dark:text-surface-600">•</span>
                    <div className="flex items-center gap-1 text-sm text-surface-500">
                      <Clock className="w-3.5 h-3.5" />
                      {mentor.lessonsCount} занятий
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {mentor.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg bg-surface-100 dark:bg-surface-800 text-xs font-medium text-surface-600 dark:text-surface-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-surface-100 dark:border-surface-800">
                    <div>
                      <span className="text-xs text-surface-500">от</span>
                      <span className="text-lg font-bold text-surface-900 dark:text-white ml-1">
                        {mentor.hourlyRate.toLocaleString()} ₽
                      </span>
                      <span className="text-sm text-surface-500">/час</span>
                    </div>
                    <span className="text-primary-500 font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                      Подробнее
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link
            href="/mentors"
            className="btn-neon inline-flex items-center gap-2"
          >
            Смотреть всех менторов
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
