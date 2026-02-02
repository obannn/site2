'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Search, Filter, Star, Clock, Users, ChevronDown, X, Briefcase, ArrowRight } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

const categories = [
  'Все направления',
  'Разработка',
  'Дизайн',
  'Менеджмент',
  'Аналитика',
  'Маркетинг',
  'DevOps',
  'Data Science',
  'Консалтинг',
];

const experienceLevels = [
  { label: 'Любой опыт', value: 'all' },
  { label: '3-5 лет', value: '3-5' },
  { label: '5-10 лет', value: '5-10' },
  { label: '10+ лет', value: '10+' },
];

const priceRanges = [
  { label: 'Любая цена', value: 'all' },
  { label: 'До ₽3,000', value: '0-3000' },
  { label: '₽3,000 - ₽5,000', value: '3000-5000' },
  { label: '₽5,000 - ₽10,000', value: '5000-10000' },
  { label: 'От ₽10,000', value: '10000+' },
];

const mockMentors = [
  {
    id: '1',
    name: 'Алексей Петров',
    title: 'Senior Software Engineer',
    company: 'Яндекс',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    rating: 4.9,
    reviewsCount: 127,
    sessionsCount: 340,
    hourlyRate: 5000,
    categories: ['Разработка', 'Карьера'],
    skills: ['React', 'Node.js', 'TypeScript', 'System Design'],
    experience: '10+ лет',
    bio: 'Помогаю разработчикам расти и находить свой путь в IT. Специализируюсь на фронтенд-разработке и архитектуре приложений.',
    availableSlots: 5,
  },
  {
    id: '2',
    name: 'Мария Иванова',
    title: 'Product Design Lead',
    company: 'VK',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
    rating: 5.0,
    reviewsCount: 89,
    sessionsCount: 210,
    hourlyRate: 4500,
    categories: ['Дизайн', 'Продукт'],
    skills: ['Figma', 'UX Research', 'Design Systems', 'Prototyping'],
    experience: '7 лет',
    bio: 'Лид продуктового дизайна с фокусом на создание человекоцентричных продуктов.',
    availableSlots: 3,
  },
  {
    id: '3',
    name: 'Дмитрий Козлов',
    title: 'Engineering Manager',
    company: 'Ozon',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
    rating: 4.8,
    reviewsCount: 156,
    sessionsCount: 420,
    hourlyRate: 7000,
    categories: ['Менеджмент', 'Карьера'],
    skills: ['Team Leadership', 'Agile', 'Technical Strategy', 'Hiring'],
    experience: '12 лет',
    bio: 'Помогаю инженерам стать лидерами. Консультирую по вопросам перехода в менеджмент и построения команд.',
    availableSlots: 2,
  },
  {
    id: '4',
    name: 'Елена Смирнова',
    title: 'Data Science Lead',
    company: 'Сбер',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face',
    rating: 4.9,
    reviewsCount: 98,
    sessionsCount: 280,
    hourlyRate: 6000,
    categories: ['Data Science', 'Аналитика'],
    skills: ['Python', 'ML', 'Deep Learning', 'NLP', 'Computer Vision'],
    experience: '8 лет',
    bio: 'Эксперт в области машинного обучения. Помогаю освоить DS с нуля или перейти на новый уровень.',
    availableSlots: 4,
  },
  {
    id: '5',
    name: 'Игорь Новиков',
    title: 'DevOps Architect',
    company: 'Авито',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face',
    rating: 4.7,
    reviewsCount: 67,
    sessionsCount: 190,
    hourlyRate: 5500,
    categories: ['DevOps', 'Разработка'],
    skills: ['Kubernetes', 'AWS', 'CI/CD', 'Terraform', 'Docker'],
    experience: '9 лет',
    bio: 'Архитектор облачных решений. Помогаю командам строить надежную и масштабируемую инфраструктуру.',
    availableSlots: 6,
  },
  {
    id: '6',
    name: 'Анна Волкова',
    title: 'Product Manager',
    company: 'Тинькофф',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
    rating: 4.9,
    reviewsCount: 112,
    sessionsCount: 310,
    hourlyRate: 4000,
    categories: ['Продукт', 'Менеджмент'],
    skills: ['Product Strategy', 'Metrics', 'A/B Testing', 'User Research'],
    experience: '6 лет',
    bio: 'Помогаю будущим продакт-менеджерам войти в профессию и развивать навыки управления продуктом.',
    availableSlots: 7,
  },
  {
    id: '7',
    name: 'Сергей Морозов',
    title: 'Senior Backend Engineer',
    company: 'Kaspersky',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&crop=face',
    rating: 4.8,
    reviewsCount: 73,
    sessionsCount: 165,
    hourlyRate: 4500,
    categories: ['Разработка'],
    skills: ['Go', 'Python', 'Microservices', 'PostgreSQL', 'Redis'],
    experience: '8 лет',
    bio: 'Бэкенд-разработчик с опытом в высоконагруженных системах. Помогу освоить Go и микросервисную архитектуру.',
    availableSlots: 4,
  },
  {
    id: '8',
    name: 'Ольга Федорова',
    title: 'Marketing Director',
    company: 'Lamoda',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face',
    rating: 4.9,
    reviewsCount: 85,
    sessionsCount: 220,
    hourlyRate: 5500,
    categories: ['Маркетинг'],
    skills: ['Digital Marketing', 'Brand Strategy', 'Performance', 'Growth'],
    experience: '10 лет',
    bio: 'Директор по маркетингу. Помогаю строить маркетинговые стратегии и развивать бренды.',
    availableSlots: 3,
  },
];

export default function MentorsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Все направления');
  const [selectedExperience, setSelectedExperience] = useState('all');
  const [selectedPrice, setSelectedPrice] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const filteredMentors = mockMentors.filter((mentor) => {
    const matchesSearch =
      mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.skills.some((skill) => skill.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      selectedCategory === 'Все направления' ||
      mentor.categories.includes(selectedCategory);

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-24">
        {/* Hero Section */}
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
                Найдите своего <span className="gradient-text">ментора</span>
              </h1>
              <p className="text-lg text-slate-400 mb-8">
                Более 850 экспертов готовы поделиться опытом и помочь вам достичь целей в карьере
              </p>

              {/* Search Bar */}
              <div className="relative max-w-2xl mx-auto">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Поиск по имени, навыку или должности..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-slate-400 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
                />
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <Filter className="w-5 h-5 text-slate-400" />
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Filters */}
        <section className="py-6 border-y border-white/5">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap items-center gap-4">
              {/* Categories */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      selectedCategory === category
                        ? 'bg-primary-500 text-white'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Advanced Filters Toggle */}
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="w-full flex flex-wrap gap-4 pt-4 border-t border-white/5 mt-4"
                >
                  {/* Experience Filter */}
                  <div className="relative">
                    <select
                      value={selectedExperience}
                      onChange={(e) => setSelectedExperience(e.target.value)}
                      className="appearance-none bg-white/5 border border-white/10 rounded-xl px-4 py-2 pr-10 text-white text-sm focus:outline-none focus:border-primary-500/50"
                    >
                      {experienceLevels.map((level) => (
                        <option key={level.value} value={level.value} className="bg-slate-900">
                          {level.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>

                  {/* Price Filter */}
                  <div className="relative">
                    <select
                      value={selectedPrice}
                      onChange={(e) => setSelectedPrice(e.target.value)}
                      className="appearance-none bg-white/5 border border-white/10 rounded-xl px-4 py-2 pr-10 text-white text-sm focus:outline-none focus:border-primary-500/50"
                    >
                      {priceRanges.map((range) => (
                        <option key={range.value} value={range.value} className="bg-slate-900">
                          {range.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>

                  {/* Clear Filters */}
                  <button
                    onClick={() => {
                      setSelectedCategory('Все направления');
                      setSelectedExperience('all');
                      setSelectedPrice('all');
                      setSearchQuery('');
                    }}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                    Сбросить фильтры
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </section>

        {/* Mentors Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <p className="text-slate-400">
                Найдено <span className="text-white font-semibold">{filteredMentors.length}</span> менторов
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredMentors.map((mentor, index) => (
                <motion.div
                  key={mentor.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link href={`/mentors/${mentor.id}`}>
                    <div className="glass-card p-6 rounded-2xl hover:border-primary-500/30 transition-all duration-300 group h-full">
                      {/* Header */}
                      <div className="flex items-start gap-4 mb-4">
                        <div className="relative w-16 h-16 rounded-xl overflow-hidden ring-2 ring-white/10">
                          <Image
                            src={mentor.avatar}
                            alt={mentor.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-white truncate group-hover:text-primary-400 transition-colors">
                            {mentor.name}
                          </h3>
                          <p className="text-sm text-slate-400 truncate">{mentor.title}</p>
                          <p className="text-sm text-primary-400">{mentor.company}</p>
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="flex items-center gap-4 mb-4 text-sm">
                        <div className="flex items-center gap-1 text-yellow-400">
                          <Star className="w-4 h-4 fill-current" />
                          <span>{mentor.rating}</span>
                          <span className="text-slate-500">({mentor.reviewsCount})</span>
                        </div>
                        <div className="flex items-center gap-1 text-slate-400">
                          <Users className="w-4 h-4" />
                          <span>{mentor.sessionsCount}</span>
                        </div>
                      </div>

                      {/* Bio */}
                      <p className="text-sm text-slate-400 mb-4 line-clamp-2">
                        {mentor.bio}
                      </p>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {mentor.skills.slice(0, 3).map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-1 text-xs bg-white/5 text-slate-300 rounded-lg"
                          >
                            {skill}
                          </span>
                        ))}
                        {mentor.skills.length > 3 && (
                          <span className="px-2 py-1 text-xs text-slate-500">
                            +{mentor.skills.length - 3}
                          </span>
                        )}
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-4 border-t border-white/5">
                        <div>
                          <p className="text-lg font-bold text-white">
                            ₽{mentor.hourlyRate.toLocaleString()}
                          </p>
                          <p className="text-xs text-slate-500">за сессию</p>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-green-400">
                          <Clock className="w-4 h-4" />
                          <span>{mentor.availableSlots} слотов</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Load More */}
            {filteredMentors.length > 0 && filteredMentors.length >= 6 && (
              <div className="text-center mt-12">
                <button 
                  onClick={() => alert('Загрузка дополнительных менторов будет доступна после подключения бэкенда')}
                  className="btn-neon"
                >
                  Показать ещё
                  <ArrowRight className="w-5 h-5 ml-2 inline" />
                </button>
              </div>
            )}

            {/* Empty State */}
            {filteredMentors.length === 0 && (
              <div className="text-center py-20">
                <div className="w-20 h-20 mx-auto mb-6 bg-white/5 rounded-full flex items-center justify-center">
                  <Search className="w-10 h-10 text-slate-500" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  Менторы не найдены
                </h3>
                <p className="text-slate-400 mb-6">
                  Попробуйте изменить параметры поиска или фильтры
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('Все направления');
                    setSelectedExperience('all');
                    setSelectedPrice('all');
                    setSearchQuery('');
                  }}
                  className="text-primary-400 hover:text-primary-300 transition-colors"
                >
                  Сбросить все фильтры
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
