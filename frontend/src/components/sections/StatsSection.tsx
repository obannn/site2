'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Users, Clock, Star, TrendingUp } from 'lucide-react'

const stats = [
  {
    icon: Users,
    value: '850+',
    label: 'Экспертов-менторов',
    description: 'из топовых компаний',
    color: 'primary',
  },
  {
    icon: Clock,
    value: '54 000+',
    label: 'Часов занятий',
    description: 'проведено на платформе',
    color: 'secondary',
  },
  {
    icon: Star,
    value: '4.9',
    label: 'Средний рейтинг',
    description: 'на основе 2 847 отзывов',
    color: 'accent',
  },
  {
    icon: TrendingUp,
    value: '81%',
    label: 'Учеников возвращаются',
    description: 'для продолжения обучения',
    color: 'success',
  },
]

const colorVariants = {
  primary: 'bg-primary-100 dark:bg-primary-900/30 text-primary-500',
  secondary: 'bg-secondary-100 dark:bg-secondary-900/30 text-secondary-500',
  accent: 'bg-accent-100 dark:bg-accent-900/30 text-accent-500',
  success: 'bg-success-100 dark:bg-success-900/30 text-success-500',
}

/**
 * Stats Section - Solvery inspired
 * 
 * Показывает ключевые метрики для социального доказательства
 */
export function StatsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-surface-50 dark:bg-surface-900" />
      
      <div className="section-container relative z-10" ref={ref}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 lg:p-8 text-center group hover:shadow-card-hover transition-all duration-300"
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center ${colorVariants[stat.color as keyof typeof colorVariants]} transition-transform duration-300 group-hover:scale-110`}>
                <stat.icon className="w-7 h-7" />
              </div>

              {/* Value */}
              <div className="text-3xl lg:text-4xl font-display font-bold text-surface-900 dark:text-white mb-2">
                {stat.value}
              </div>

              {/* Label */}
              <div className="font-semibold text-surface-700 dark:text-surface-200 mb-1">
                {stat.label}
              </div>

              {/* Description */}
              <div className="text-sm text-surface-500 dark:text-surface-400">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
