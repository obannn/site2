'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Star, 
  Clock, 
  Users, 
  Calendar, 
  MessageSquare, 
  Video, 
  CheckCircle2, 
  ArrowLeft,
  Briefcase,
  GraduationCap,
  Globe,
  Linkedin,
  Twitter,
  ChevronRight,
  Play
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

// Mock data - в реальном приложении будет загружаться с API
const mentor = {
  id: '1',
  name: 'Алексей Петров',
  title: 'Senior Software Engineer',
  company: 'Яндекс',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
  coverImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=400&fit=crop',
  rating: 4.9,
  reviewsCount: 127,
  sessionsCount: 340,
  hourlyRate: 5000,
  categories: ['Разработка', 'Карьера'],
  skills: ['React', 'Node.js', 'TypeScript', 'System Design', 'JavaScript', 'Next.js', 'GraphQL', 'PostgreSQL'],
  experience: '10+ лет',
  languages: ['Русский', 'English'],
  timezone: 'UTC+3 (Москва)',
  responseTime: '< 24 часов',
  bio: `Привет! Меня зовут Алексей, и я Senior Software Engineer в Яндексе с более чем 10-летним опытом в разработке.

За свою карьеру я прошел путь от junior-разработчика до технического лидера команды. Работал в стартапах и крупных компаниях, участвовал в создании продуктов с миллионами пользователей.

Моя специализация — фронтенд-разработка и архитектура веб-приложений. Я глубоко погружен в экосистему React и TypeScript, активно использую современные практики разработки.

**Чем могу помочь:**
- Подготовка к собеседованиям в топовые IT-компании
- Ревью кода и архитектурные консультации
- Планирование карьеры в IT
- Освоение новых технологий и фреймворков
- Переход с других языков на JavaScript/TypeScript`,
  availableSlots: [
    { date: '2024-01-15', times: ['10:00', '14:00', '18:00'] },
    { date: '2024-01-16', times: ['11:00', '15:00', '19:00'] },
    { date: '2024-01-17', times: ['10:00', '12:00', '16:00'] },
  ],
  services: [
    {
      id: 'consultation',
      name: 'Консультация 1:1',
      description: 'Персональная видео-сессия для обсуждения ваших вопросов',
      duration: 60,
      price: 5000,
    },
    {
      id: 'code-review',
      name: 'Code Review',
      description: 'Детальный разбор вашего кода с рекомендациями по улучшению',
      duration: 90,
      price: 7000,
    },
    {
      id: 'career',
      name: 'Карьерная консультация',
      description: 'Помощь в планировании карьеры и подготовке к собеседованиям',
      duration: 60,
      price: 5000,
    },
    {
      id: 'mentoring-month',
      name: 'Менторинг на месяц',
      description: '4 сессии + поддержка в чате + ревью кода',
      duration: 240,
      price: 25000,
    },
  ],
  workHistory: [
    { company: 'Яндекс', role: 'Senior Software Engineer', period: '2021 - н.в.' },
    { company: 'Ozon', role: 'Software Engineer', period: '2018 - 2021' },
    { company: 'Mail.ru', role: 'Junior Developer', period: '2015 - 2018' },
  ],
  education: [
    { institution: 'МГТУ им. Баумана', degree: 'Информатика и вычислительная техника', year: '2015' },
  ],
  reviews: [
    {
      id: '1',
      author: 'Михаил К.',
      avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcabd36?w=100&h=100&fit=crop&crop=face',
      rating: 5,
      date: '2024-01-10',
      text: 'Отличная консультация! Алексей помог разобраться с архитектурой проекта и дал много ценных советов по оптимизации. Очень рекомендую!',
    },
    {
      id: '2',
      author: 'Анна С.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
      rating: 5,
      date: '2024-01-05',
      text: 'Благодаря Алексею успешно прошла собеседование в Яндекс! Отличная подготовка к техническим вопросам и системному дизайну.',
    },
    {
      id: '3',
      author: 'Дмитрий П.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      rating: 5,
      date: '2023-12-28',
      text: 'Менторинг на высшем уровне. За месяц работы с Алексеем значительно улучшил свои навыки в React и TypeScript.',
    },
  ],
  socialLinks: {
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    github: 'https://github.com',
  },
};

export default function MentorPage() {
  const [selectedService, setSelectedService] = useState(mentor.services[0]);
  const [activeTab, setActiveTab] = useState<'about' | 'reviews'>('about');

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-20">
        {/* Cover Image */}
        <div className="relative h-64 md:h-80">
          <Image
            src={mentor.coverImage}
            alt="Cover"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
        </div>

        <div className="container mx-auto px-4 -mt-32 relative z-10">
          {/* Back Button */}
          <Link
            href="/mentors"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Назад к списку
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Profile Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6 md:p-8 rounded-2xl"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="relative w-32 h-32 rounded-2xl overflow-hidden ring-4 ring-primary-500/20 flex-shrink-0">
                    <Image
                      src={mentor.avatar}
                      alt={mentor.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">
                          {mentor.name}
                        </h1>
                        <p className="text-lg text-slate-400">{mentor.title}</p>
                        <p className="text-primary-400 font-medium">{mentor.company}</p>
                      </div>
                      <div className="flex gap-2">
                        {mentor.socialLinks.linkedin && (
                          <a
                            href={mentor.socialLinks.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
                          >
                            <Linkedin className="w-5 h-5 text-slate-400" />
                          </a>
                        )}
                        {mentor.socialLinks.twitter && (
                          <a
                            href={mentor.socialLinks.twitter}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
                          >
                            <Twitter className="w-5 h-5 text-slate-400" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="flex flex-wrap gap-6 mb-4">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 text-yellow-400">
                          <Star className="w-5 h-5 fill-current" />
                          <span className="font-semibold">{mentor.rating}</span>
                        </div>
                        <span className="text-slate-500">({mentor.reviewsCount} отзывов)</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-400">
                        <Users className="w-5 h-5" />
                        <span>{mentor.sessionsCount} сессий</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-400">
                        <Briefcase className="w-5 h-5" />
                        <span>{mentor.experience} опыта</span>
                      </div>
                    </div>

                    {/* Quick Info */}
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-2 text-slate-400">
                        <Globe className="w-4 h-4" />
                        <span>{mentor.languages.join(', ')}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-400">
                        <Clock className="w-4 h-4" />
                        <span>{mentor.timezone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-green-400">
                        <MessageSquare className="w-4 h-4" />
                        <span>Отвечает {mentor.responseTime}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Skills */}
                <div className="mt-6 pt-6 border-t border-white/10">
                  <h3 className="text-sm font-medium text-slate-400 mb-3">Навыки и экспертиза</h3>
                  <div className="flex flex-wrap gap-2">
                    {mentor.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 bg-primary-500/10 text-primary-400 rounded-lg text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Tabs */}
              <div className="flex gap-4 border-b border-white/10">
                <button
                  onClick={() => setActiveTab('about')}
                  className={`pb-4 px-2 text-sm font-medium transition-colors relative ${
                    activeTab === 'about' ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  О менторе
                  {activeTab === 'about' && (
                    <motion.div
                      layoutId="tab-indicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500"
                    />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`pb-4 px-2 text-sm font-medium transition-colors relative ${
                    activeTab === 'reviews' ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Отзывы ({mentor.reviewsCount})
                  {activeTab === 'reviews' && (
                    <motion.div
                      layoutId="tab-indicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500"
                    />
                  )}
                </button>
              </div>

              {/* Tab Content */}
              {activeTab === 'about' ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-8"
                >
                  {/* Bio */}
                  <div className="glass-card p-6 rounded-2xl">
                    <h2 className="text-lg font-semibold text-white mb-4">О себе</h2>
                    <div className="prose prose-invert prose-slate max-w-none">
                      {mentor.bio.split('\n\n').map((paragraph, index) => (
                        <p key={index} className="text-slate-300 leading-relaxed mb-4">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Work History */}
                  <div className="glass-card p-6 rounded-2xl">
                    <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-primary-400" />
                      Опыт работы
                    </h2>
                    <div className="space-y-4">
                      {mentor.workHistory.map((job, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-4 p-4 bg-white/5 rounded-xl"
                        >
                          <div className="w-10 h-10 bg-primary-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Briefcase className="w-5 h-5 text-primary-400" />
                          </div>
                          <div>
                            <h3 className="font-medium text-white">{job.role}</h3>
                            <p className="text-primary-400">{job.company}</p>
                            <p className="text-sm text-slate-500">{job.period}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Education */}
                  <div className="glass-card p-6 rounded-2xl">
                    <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-primary-400" />
                      Образование
                    </h2>
                    <div className="space-y-4">
                      {mentor.education.map((edu, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-4 p-4 bg-white/5 rounded-xl"
                        >
                          <div className="w-10 h-10 bg-primary-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <GraduationCap className="w-5 h-5 text-primary-400" />
                          </div>
                          <div>
                            <h3 className="font-medium text-white">{edu.institution}</h3>
                            <p className="text-slate-400">{edu.degree}</p>
                            <p className="text-sm text-slate-500">{edu.year}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
                >
                  {/* Reviews Summary */}
                  <div className="glass-card p-6 rounded-2xl">
                    <div className="flex items-center gap-6">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-white">{mentor.rating}</div>
                        <div className="flex items-center gap-1 justify-center my-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-5 h-5 ${
                                star <= Math.round(mentor.rating)
                                  ? 'text-yellow-400 fill-current'
                                  : 'text-slate-600'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-sm text-slate-400">{mentor.reviewsCount} отзывов</p>
                      </div>
                      <div className="flex-1 space-y-2">
                        {[5, 4, 3, 2, 1].map((rating) => (
                          <div key={rating} className="flex items-center gap-2">
                            <span className="text-sm text-slate-400 w-3">{rating}</span>
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                            <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-yellow-400 rounded-full"
                                style={{
                                  width: rating === 5 ? '85%' : rating === 4 ? '10%' : '5%',
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Reviews List */}
                  {mentor.reviews.map((review) => (
                    <div key={review.id} className="glass-card p-6 rounded-2xl">
                      <div className="flex items-start gap-4">
                        <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                          <Image
                            src={review.avatar}
                            alt={review.author}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-medium text-white">{review.author}</h3>
                            <span className="text-sm text-slate-500">{review.date}</span>
                          </div>
                          <div className="flex items-center gap-1 mb-3">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-4 h-4 ${
                                  star <= review.rating
                                    ? 'text-yellow-400 fill-current'
                                    : 'text-slate-600'
                                }`}
                              />
                            ))}
                          </div>
                          <p className="text-slate-300">{review.text}</p>
                        </div>
                      </div>
                    </div>
                  ))}

                  <button 
                    onClick={() => alert('Все отзывы будут доступны после подключения бэкенда')}
                    className="w-full py-3 text-primary-400 hover:text-primary-300 transition-colors"
                  >
                    Показать все отзывы
                  </button>
                </motion.div>
              )}
            </div>

            {/* Sidebar - Booking */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass-card p-6 rounded-2xl sticky top-24"
              >
                <h2 className="text-lg font-semibold text-white mb-6">Записаться на сессию</h2>

                {/* Services */}
                <div className="space-y-3 mb-6">
                  {mentor.services.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => setSelectedService(service)}
                      className={`w-full text-left p-4 rounded-xl border transition-all ${
                        selectedService.id === service.id
                          ? 'border-primary-500 bg-primary-500/10'
                          : 'border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-medium text-white">{service.name}</h3>
                        <span className="text-primary-400 font-semibold">
                          ₽{service.price.toLocaleString()}
                        </span>
                      </div>
                      <p className="text-sm text-slate-400 mb-2">{service.description}</p>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Clock className="w-3 h-3" />
                        <span>{service.duration} мин</span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Book Button */}
                <button 
                  onClick={() => alert(`Бронирование "${selectedService.name}" будет доступно после подключения бэкенда`)}
                  className="w-full btn-neon mb-4"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Выбрать время
                </button>

                {/* Additional Actions */}
                <div className="flex gap-3">
                  <button 
                    onClick={() => alert('Чат с ментором будет доступен после регистрации')}
                    className="flex-1 py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Написать
                  </button>
                  <button 
                    onClick={() => alert('Intro-звонок будет доступен после регистрации')}
                    className="flex-1 py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white transition-colors flex items-center justify-center gap-2"
                  >
                    <Video className="w-4 h-4" />
                    Intro-звонок
                  </button>
                </div>

                {/* Guarantee */}
                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-white font-medium">Гарантия возврата</p>
                      <p className="text-xs text-slate-400">
                        Если сессия не оправдала ожиданий, мы вернём деньги
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="py-20" />
      </main>
      <Footer />
    </>
  );
}
