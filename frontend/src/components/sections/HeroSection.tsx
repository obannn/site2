'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Play, Star, Users, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react'

// Данные менторов для карусели
const featuredMentors = [
  {
    id: '1',
    name: 'Алексей Козлов',
    initials: 'АК',
    role: 'Senior Frontend Developer',
    company: 'Яндекс',
    rating: 4.98,
    reviewsCount: 127,
    hourlyRate: 2500,
    skills: ['React', 'TypeScript', 'Next.js', 'System Design'],
    gradient: 'from-primary-400 to-secondary-500',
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
    skills: ['Product Strategy', 'A/B Testing', 'Analytics', 'Roadmap'],
    gradient: 'from-secondary-400 to-accent-500',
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
    skills: ['Python', 'ML', 'Deep Learning', 'NLP'],
    gradient: 'from-accent-400 to-success-500',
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
    skills: ['Figma', 'UX Research', 'Design Systems', 'Prototyping'],
    gradient: 'from-success-400 to-primary-500',
  },
]

/**
 * Hero Section - Future Today Aesthetic
 * 
 * - Glassmorphism карточки
 * - Mesh градиенты на фоне
 * - Плавающие орбы с blur
 * - Карусель менторов
 */
export function HeroSection() {
  const [currentMentor, setCurrentMentor] = useState(0)
  const [direction, setDirection] = useState(0)

  const nextMentor = () => {
    setDirection(1)
    setCurrentMentor((prev) => (prev + 1) % featuredMentors.length)
  }

  const prevMentor = () => {
    setDirection(-1)
    setCurrentMentor((prev) => (prev - 1 + featuredMentors.length) % featuredMentors.length)
  }

  // Автопрокрутка
  useEffect(() => {
    const interval = setInterval(() => {
      nextMentor()
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const mentor = featuredMentors[currentMentor]

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -300 : 300,
      opacity: 0,
    }),
  }
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 mesh-gradient" />
      
      {/* Floating Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-orb bg-orb-primary" 
           style={{ animationDelay: '0s' }} />
      <div className="absolute top-40 right-20 w-96 h-96 bg-orb bg-orb-secondary" 
           style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-20 left-1/3 w-64 h-64 bg-orb bg-orb-accent" 
           style={{ animationDelay: '4s' }} />
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
           style={{
             backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
           }} 
      />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100/80 dark:bg-primary-900/30 backdrop-blur-sm mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-success-500 animate-pulse" />
              <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
                850+ активных менторов онлайн
              </span>
            </motion.div>

            {/* Headline */}
            <h1 className="text-display-xl lg:text-display-2xl font-display font-bold text-balance mb-6">
              <span className="text-surface-900 dark:text-white">
                Найди ментора,
              </span>
              <br />
              <span className="gradient-text">
                который изменит твою карьеру
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl text-surface-600 dark:text-surface-300 mb-8 max-w-lg">
              Индивидуальные занятия с экспертами из 
              <span className="font-semibold text-surface-900 dark:text-white"> Яндекса, Сбера, Авито </span>
              и других топовых компаний.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-12">
              <Link href="/mentors" className="btn-neon inline-flex items-center gap-2 text-lg px-8 py-4">
                Найти ментора
                <ArrowRight className="w-5 h-5" />
              </Link>
              
              <Link href="#how-it-works" className="btn-secondary inline-flex items-center gap-2 text-lg px-8 py-4 group">
                <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Как это работает
              </Link>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 border-2 border-white dark:border-surface-900 flex items-center justify-center text-white text-sm font-medium"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <span className="text-sm text-surface-600 dark:text-surface-400">
                  +13 000 учеников
                </span>
              </div>

              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="ml-2 text-sm font-medium text-surface-900 dark:text-white">
                  4.9
                </span>
                <span className="text-sm text-surface-500">
                  (2 847 отзывов)
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Mentor Carousel */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            {/* Main Card with Carousel */}
            <div className="glass-card p-8 relative overflow-visible">
              {/* Navigation Arrows - outside the card */}
              <button
                onClick={prevMentor}
                className="absolute top-1/2 -translate-y-1/2 -left-5 z-20 w-12 h-12 rounded-full bg-surface-900 dark:bg-white hover:bg-surface-800 dark:hover:bg-surface-100 shadow-lg flex items-center justify-center transition-all hover:scale-110 group"
                aria-label="Предыдущий ментор"
              >
                <ChevronLeft className="w-6 h-6 text-white dark:text-surface-900 group-hover:scale-110 transition-transform" />
              </button>
              
              <button
                onClick={nextMentor}
                className="absolute top-1/2 -translate-y-1/2 -right-5 z-20 w-12 h-12 rounded-full bg-surface-900 dark:bg-white hover:bg-surface-800 dark:hover:bg-surface-100 shadow-lg flex items-center justify-center transition-all hover:scale-110 group"
                aria-label="Следующий ментор"
              >
                <ChevronRight className="w-6 h-6 text-white dark:text-surface-900 group-hover:scale-110 transition-transform" />
              </button>

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={mentor.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  {/* Mentor Preview Card */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${mentor.gradient} flex items-center justify-center text-white text-2xl font-bold`}>
                      {mentor.initials}
                    </div>
                    <div>
                      <h3 className="font-semibold text-surface-900 dark:text-white text-lg">
                        {mentor.name}
                      </h3>
                      <p className="text-primary-500 font-medium">
                        {mentor.role} @ {mentor.company}
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{mentor.rating}</span>
                        <span className="text-sm text-surface-500">({mentor.reviewsCount} отзывов)</span>
                      </div>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {mentor.skills.map((skill) => (
                      <span key={skill} className="category-badge">
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Features */}
                  <div className="space-y-3 mb-6">
                    {[
                      'Бесплатная пробная консультация',
                      'Индивидуальный план развития',
                      'Помощь с трудоустройством',
                    ].map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-surface-600 dark:text-surface-300">
                        <CheckCircle className="w-5 h-5 text-success-500 shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-sm text-surface-500">от</span>
                      <span className="text-2xl font-bold text-surface-900 dark:text-white ml-1">
                        {mentor.hourlyRate.toLocaleString()} ₽
                      </span>
                      <span className="text-surface-500">/час</span>
                    </div>
                    <Link href={`/mentors/${mentor.id}`} className="btn-neon">
                      Записаться
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Dots Indicator */}
              <div className="flex justify-center gap-2 mt-6">
                {featuredMentors.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setDirection(index > currentMentor ? 1 : -1)
                      setCurrentMentor(index)
                    }}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentMentor
                        ? 'w-6 bg-primary-500'
                        : 'bg-surface-400 hover:bg-surface-300'
                    }`}
                    aria-label={`Ментор ${index + 1}`}
                  />
                ))}
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-accent-500/20 to-primary-500/20 rounded-full blur-2xl pointer-events-none" />
            </div>

            {/* Floating Stats Cards - repositioned */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-4 left-4 glass-card px-4 py-3 z-10"
            >
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-success-100 dark:bg-success-900/30 flex items-center justify-center">
                  <Users className="w-5 h-5 text-success-500" />
                </div>
                <div>
                  <p className="text-lg font-bold text-surface-900 dark:text-white">54 000+</p>
                  <p className="text-xs text-surface-500">занятий</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -top-4 right-4 glass-card px-4 py-3 z-10"
            >
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-primary-500" />
                </div>
                <div>
                  <p className="text-lg font-bold text-surface-900 dark:text-white">81%</p>
                  <p className="text-xs text-surface-500">возвращаются</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
