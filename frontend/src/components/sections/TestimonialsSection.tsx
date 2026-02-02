'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    id: '1',
    author: 'Елена Воронина',
    role: 'UX/UI Designer',
    company: 'Устроилась в Сбер',
    mentorName: 'Мария Верхунова',
    mentorRole: 'Lead Designer @ VK',
    rating: 5,
    text: 'Еще до первой консультации с Марией я понимала, что она тот самый наставник, которого я давно искала. И я не ошиблась. Она удивительный человек, несомненный профессионал в сфере UX/UI, невероятно отзывчивая и милая. После обучения с ней я получила оффер в Сбер!',
    gradient: 'from-primary-400 to-primary-600',
  },
  {
    id: '2',
    author: 'Евгений Морозов',
    role: 'Frontend Developer',
    company: 'Устроился в Яндекс',
    mentorName: 'Владимир Синицын',
    mentorRole: 'Senior Frontend @ Яндекс',
    rating: 5,
    text: 'Владимир — супер ментор! К сильным сторонам могу отнести то, что он подталкивает на самостоятельное изучение технологий. За 3 месяца работы с ним я подтянул React, TypeScript и прошёл собеседование в Яндекс.',
    gradient: 'from-secondary-400 to-secondary-600',
  },
  {
    id: '3',
    author: 'Антон Малов',
    role: 'QA Engineer',
    company: 'Устроился в Авито',
    mentorName: 'Денис Хахалкин',
    mentorRole: 'QA Lead @ Авито',
    rating: 5,
    text: 'Созвоны проходили комфортно. Видно, что Денису нравится преподавать. За это время нашли довольно много пробелов в знаниях. Я гораздо увереннее стал себя чувствовать во время собеседований.',
    gradient: 'from-accent-400 to-accent-600',
  },
  {
    id: '4',
    author: 'Александр Матасов',
    role: 'Backend Developer',
    company: 'Устроился в МТС',
    mentorName: 'Алексей Сафонов',
    mentorRole: 'Tech Lead @ МТС',
    rating: 5,
    text: 'Занятия мне очень понравились. Благодаря знаниям Алексея и опыту у меня изменилась в лучшую сторону ситуация с поиском работы. Мы отработали несколько тем по архитектуре, разобрали тестовые задания.',
    gradient: 'from-success-400 to-success-600',
  },
]

/**
 * Testimonials Section - Skillbox + Solvery style
 * 
 * Отзывы с привязкой к конкретным менторам
 */
export function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeIndex, setActiveIndex] = useState(0)

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-surface-50 dark:bg-surface-900" ref={ref}>
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="section-title mb-4">
            Отзывы наших <span className="gradient-text">учеников</span>
          </h2>
          <p className="text-lg text-surface-600 dark:text-surface-400 max-w-2xl mx-auto">
            Через MentorHub прошло уже более <strong className="text-surface-900 dark:text-white">54 000 часов</strong> занятий
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <motion.div
              className="flex"
              animate={{ x: `-${activeIndex * 100}%` }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className="glass-card p-8 lg:p-12 max-w-4xl mx-auto">
                    {/* Quote Icon */}
                    <div className="w-12 h-12 rounded-2xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mb-6">
                      <Quote className="w-6 h-6 text-primary-500" />
                    </div>

                    {/* Rating */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < testimonial.rating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-surface-300'
                          }`}
                        />
                      ))}
                    </div>

                    {/* Text */}
                    <blockquote className="text-lg lg:text-xl text-surface-700 dark:text-surface-300 mb-8 leading-relaxed">
                      "{testimonial.text}"
                    </blockquote>

                    {/* Author & Mentor */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-surface-200 dark:border-surface-700">
                      {/* Author */}
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white font-bold`}>
                          {testimonial.author.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="font-semibold text-surface-900 dark:text-white">
                            {testimonial.author}
                          </div>
                          <div className="text-sm text-surface-500">
                            {testimonial.role} • {testimonial.company}
                          </div>
                        </div>
                      </div>

                      {/* Mentor */}
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-surface-500">Ментор:</span>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-surface-200 dark:bg-surface-700 flex items-center justify-center text-sm font-medium">
                            {testimonial.mentorName.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <div className="text-sm font-medium text-surface-900 dark:text-white">
                              {testimonial.mentorName}
                            </div>
                            <div className="text-xs text-surface-500">
                              {testimonial.mentorRole}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
              aria-label="Предыдущий отзыв"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    index === activeIndex
                      ? 'w-8 bg-primary-500'
                      : 'bg-surface-300 dark:bg-surface-600 hover:bg-surface-400'
                  }`}
                  aria-label={`Перейти к отзыву ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
              aria-label="Следующий отзыв"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-surface-600 dark:text-surface-400">
            Многие ученики MentorHub продолжают работать с наставником даже после решения задачи — трудоустройства или сдачи проекта
          </p>
          <p className="mt-2">
            <span className="text-3xl font-bold gradient-text">81%</span>
            <span className="text-surface-500 ml-2">учеников впоследствии обращаются для решения новых задач</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
