'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Code, 
  Palette, 
  TrendingUp, 
  BarChart3, 
  Megaphone, 
  Shield, 
  Database, 
  Briefcase,
  ArrowRight,
  Users,
  Star
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

const categories = [
  {
    id: 'development',
    name: 'Разработка',
    description: 'Frontend, Backend, Mobile, DevOps и другие направления программирования',
    icon: Code,
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-500/10',
    mentorsCount: 245,
    avgRating: 4.9,
    subcategories: ['Frontend', 'Backend', 'Mobile', 'Fullstack', 'DevOps', 'QA'],
  },
  {
    id: 'design',
    name: 'Дизайн',
    description: 'UX/UI, продуктовый дизайн, графический дизайн и иллюстрация',
    icon: Palette,
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-500/10',
    mentorsCount: 128,
    avgRating: 4.8,
    subcategories: ['UX/UI', 'Product Design', 'Graphic Design', 'Motion Design'],
  },
  {
    id: 'management',
    name: 'Менеджмент',
    description: 'Управление проектами, продуктами и командами',
    icon: Briefcase,
    color: 'from-amber-500 to-orange-500',
    bgColor: 'bg-amber-500/10',
    mentorsCount: 89,
    avgRating: 4.9,
    subcategories: ['Project Management', 'Product Management', 'Team Lead', 'CTO'],
  },
  {
    id: 'analytics',
    name: 'Аналитика',
    description: 'Бизнес-аналитика, системная аналитика, BI',
    icon: BarChart3,
    color: 'from-green-500 to-emerald-500',
    bgColor: 'bg-green-500/10',
    mentorsCount: 67,
    avgRating: 4.7,
    subcategories: ['Business Analysis', 'System Analysis', 'BI', 'Product Analytics'],
  },
  {
    id: 'marketing',
    name: 'Маркетинг',
    description: 'Digital-маркетинг, SMM, контент и growth',
    icon: Megaphone,
    color: 'from-red-500 to-rose-500',
    bgColor: 'bg-red-500/10',
    mentorsCount: 54,
    avgRating: 4.8,
    subcategories: ['Digital Marketing', 'SMM', 'Content', 'Growth', 'SEO'],
  },
  {
    id: 'data-science',
    name: 'Data Science',
    description: 'ML, Deep Learning, NLP, Computer Vision',
    icon: Database,
    color: 'from-indigo-500 to-violet-500',
    bgColor: 'bg-indigo-500/10',
    mentorsCount: 78,
    avgRating: 4.9,
    subcategories: ['Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision'],
  },
  {
    id: 'security',
    name: 'Кибербезопасность',
    description: 'Информационная безопасность, пентест, SOC',
    icon: Shield,
    color: 'from-slate-500 to-zinc-500',
    bgColor: 'bg-slate-500/10',
    mentorsCount: 34,
    avgRating: 4.8,
    subcategories: ['InfoSec', 'Penetration Testing', 'SOC', 'Security Architecture'],
  },
  {
    id: 'career',
    name: 'Карьера',
    description: 'Развитие карьеры, переход в IT, подготовка к собеседованиям',
    icon: TrendingUp,
    color: 'from-teal-500 to-cyan-500',
    bgColor: 'bg-teal-500/10',
    mentorsCount: 156,
    avgRating: 4.9,
    subcategories: ['Career Switch', 'Interview Prep', 'Resume Review', 'Salary Negotiation'],
  },
];

export default function CategoriesPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-24">
        {/* Hero */}
        <section className="relative py-16 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-[120px]" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-[120px]" />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Категории <span className="gradient-text">менторства</span>
              </h1>
              <p className="text-lg text-slate-400">
                Выберите направление и найдите ментора с нужной экспертизой
              </p>
            </motion.div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {categories.map((category, index) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link href={`/mentors?category=${category.id}`}>
                    <div className="glass-card p-6 rounded-2xl h-full hover:border-primary-500/30 transition-all duration-300 group">
                      {/* Icon */}
                      <div className={`w-14 h-14 rounded-xl ${category.bgColor} flex items-center justify-center mb-4`}>
                        <category.icon className={`w-7 h-7 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`} style={{ stroke: 'url(#gradient)' }} />
                        <category.icon className="w-7 h-7 text-white/80" />
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors">
                        {category.name}
                      </h3>

                      {/* Description */}
                      <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                        {category.description}
                      </p>

                      {/* Subcategories */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {category.subcategories.slice(0, 3).map((sub) => (
                          <span
                            key={sub}
                            className="px-2 py-1 text-xs bg-white/5 text-slate-300 rounded-lg"
                          >
                            {sub}
                          </span>
                        ))}
                        {category.subcategories.length > 3 && (
                          <span className="px-2 py-1 text-xs text-slate-500">
                            +{category.subcategories.length - 3}
                          </span>
                        )}
                      </div>

                      {/* Stats */}
                      <div className="flex items-center justify-between pt-4 border-t border-white/5">
                        <div className="flex items-center gap-1 text-sm text-slate-400">
                          <Users className="w-4 h-4" />
                          <span>{category.mentorsCount} менторов</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-yellow-400">
                          <Star className="w-4 h-4 fill-current" />
                          <span>{category.avgRating}</span>
                        </div>
                      </div>

                      {/* Arrow */}
                      <div className="mt-4 flex items-center gap-1 text-primary-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                        <span>Смотреть менторов</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 md:p-12 rounded-2xl text-center relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-accent-500/10" />
              <div className="relative z-10">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Не нашли нужную категорию?
                </h2>
                <p className="text-slate-400 mb-6 max-w-xl mx-auto">
                  Напишите нам, и мы поможем подобрать ментора под ваш уникальный запрос
                </p>
                <Link href="/become-mentor" className="btn-neon inline-flex items-center gap-2">
                  Связаться с нами
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
