'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import { Search, Users, MessageCircle, Rocket } from 'lucide-react'

const steps = [
  {
    icon: Search,
    title: 'Сформулируйте запрос',
    description: 'Определите, какие навыки хотите развить и какие цели достичь.',
    color: 'primary',
  },
  {
    icon: Users,
    title: 'Выберите ментора',
    description: 'Изучите профили экспертов, их опыт, отзывы и рейтинг.',
    color: 'secondary',
  },
  {
    icon: MessageCircle,
    title: 'Познакомьтесь бесплатно',
    description: '15 минут бесплатной консультации для знакомства.',
    color: 'accent',
  },
  {
    icon: Rocket,
    title: 'Занимайтесь и растите',
    description: 'Регулярные занятия и обратная связь от эксперта.',
    color: 'success',
  },
]

const colorVariants: Record<string, { bg: string; text: string }> = {
  primary: {
    bg: 'bg-primary-100 dark:bg-primary-900/30',
    text: 'text-primary-500',
  },
  secondary: {
    bg: 'bg-secondary-100 dark:bg-secondary-900/30',
    text: 'text-secondary-500',
  },
  accent: {
    bg: 'bg-accent-100 dark:bg-accent-900/30',
    text: 'text-accent-500',
  },
  success: {
    bg: 'bg-success-100 dark:bg-success-900/30',
    text: 'text-success-500',
  },
}

export function HowItWorksSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-surface-50 dark:bg-surface-900" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="section-title mb-4">
            Как это <span className="gradient-text">работает?</span>
          </h2>
          <p className="text-lg text-surface-600 dark:text-surface-400 max-w-2xl mx-auto">
            От первого запроса до карьерного роста — всего 4 простых шага
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const colors = colorVariants[step.color]
            
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative"
              >
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-surface-200 to-transparent dark:from-surface-700 z-0" />
                )}

                <div className="glass-card p-6 h-full relative z-10 group hover:shadow-card-hover transition-all duration-300">
                  <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-surface-900 dark:bg-white text-white dark:text-surface-900 flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>

                  <div className={`w-16 h-16 rounded-2xl ${colors.bg} flex items-center justify-center mb-4`}>
                    <step.icon className={`w-8 h-8 ${colors.text}`} />
                  </div>

                  <h3 className="font-semibold text-lg text-surface-900 dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-surface-600 dark:text-surface-400">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="mt-16 glass-card p-8 lg:p-12 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 mesh-gradient opacity-50" />
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success-100 dark:bg-success-900/30 text-success-600 dark:text-success-400 font-medium mb-4">
              <span className="w-2 h-2 rounded-full bg-success-500 animate-pulse" />
              15 бесплатных минут!
            </div>
            
            <h3 className="text-2xl lg:text-3xl font-display font-bold text-surface-900 dark:text-white mb-4">
              Познакомьтесь с ментором без оплаты
            </h3>
            
            <p className="text-surface-600 dark:text-surface-400 max-w-xl mx-auto mb-6">
              Бесплатная встреча для знакомства и обсуждения плана занятий
            </p>

            <Link href="/mentors" className="btn-neon text-lg px-8 py-4 inline-block">
              Подобрать ментора
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
