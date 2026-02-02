'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import { 
  Code, 
  Palette, 
  BarChart3, 
  Smartphone, 
  Brain, 
  Shield, 
  Cloud, 
  Users,
  ArrowRight
} from 'lucide-react'

const categories = [
  {
    icon: Code,
    name: 'Backend',
    skills: ['Python', 'Java', 'Node.js', 'Go', 'C#'],
    mentorsCount: 156,
    color: 'primary',
  },
  {
    icon: Palette,
    name: 'Frontend',
    skills: ['React', 'Vue', 'Angular', 'TypeScript', 'Next.js'],
    mentorsCount: 134,
    color: 'secondary',
  },
  {
    icon: Smartphone,
    name: 'Mobile',
    skills: ['iOS', 'Android', 'Flutter', 'React Native', 'Kotlin'],
    mentorsCount: 89,
    color: 'accent',
  },
  {
    icon: Brain,
    name: 'Data Science & ML',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'SQL', 'NLP'],
    mentorsCount: 112,
    color: 'success',
  },
  {
    icon: BarChart3,
    name: 'Product & Analytics',
    skills: ['Product Management', 'Analytics', 'A/B Testing', 'Metrics'],
    mentorsCount: 78,
    color: 'primary',
  },
  {
    icon: Palette,
    name: 'Design',
    skills: ['UI/UX', 'Figma', 'Product Design', 'Research', 'Prototyping'],
    mentorsCount: 67,
    color: 'secondary',
  },
  {
    icon: Shield,
    name: 'DevOps & Security',
    skills: ['Docker', 'Kubernetes', 'CI/CD', 'AWS', 'Cybersecurity'],
    mentorsCount: 54,
    color: 'accent',
  },
  {
    icon: Users,
    name: 'Management',
    skills: ['Team Lead', 'Engineering Manager', 'CTO', 'Agile', 'Scrum'],
    mentorsCount: 45,
    color: 'success',
  },
]

const colorVariants = {
  primary: {
    bg: 'bg-primary-100 dark:bg-primary-900/30',
    text: 'text-primary-500',
    hover: 'group-hover:bg-primary-500 group-hover:text-white',
  },
  secondary: {
    bg: 'bg-secondary-100 dark:bg-secondary-900/30',
    text: 'text-secondary-500',
    hover: 'group-hover:bg-secondary-500 group-hover:text-white',
  },
  accent: {
    bg: 'bg-accent-100 dark:bg-accent-900/30',
    text: 'text-accent-500',
    hover: 'group-hover:bg-accent-500 group-hover:text-white',
  },
  success: {
    bg: 'bg-success-100 dark:bg-success-900/30',
    text: 'text-success-500',
    hover: 'group-hover:bg-success-500 group-hover:text-white',
  },
}

/**
 * Categories Section - Skillbox-inspired grid
 * 
 * Сетка категорий для навигации по специализациям менторов
 */
export function CategoriesSection() {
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
            Выберите нужную <span className="gradient-text">категорию</span>
          </h2>
          <p className="text-lg text-surface-600 dark:text-surface-400 max-w-2xl mx-auto">
            И начните заниматься с IT специалистами 1 на 1 прямо сейчас
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const colors = colorVariants[category.color as keyof typeof colorVariants]
            
            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link 
                  href={`/mentors?category=${encodeURIComponent(category.name)}`}
                  className="block group"
                >
                  <div className="glass-card p-6 h-full transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1">
                    {/* Icon */}
                    <div className={`w-14 h-14 rounded-2xl ${colors.bg} ${colors.text} ${colors.hover} flex items-center justify-center mb-4 transition-all duration-300`}>
                      <category.icon className="w-7 h-7" />
                    </div>

                    {/* Name & Count */}
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-semibold text-lg text-surface-900 dark:text-white group-hover:text-primary-500 transition-colors">
                        {category.name}
                      </h3>
                      <span className="text-sm text-surface-500 bg-surface-100 dark:bg-surface-800 px-2 py-0.5 rounded-full">
                        {category.mentorsCount}
                      </span>
                    </div>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {category.skills.slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className="text-xs text-surface-500 dark:text-surface-400"
                        >
                          {skill}
                        </span>
                      ))}
                      {category.skills.length > 3 && (
                        <span className="text-xs text-surface-400">
                          +{category.skills.length - 3}
                        </span>
                      )}
                    </div>

                    {/* CTA */}
                    <div className="flex items-center gap-1 text-sm font-medium text-primary-500 group-hover:gap-2 transition-all">
                      Смотреть менторов
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
