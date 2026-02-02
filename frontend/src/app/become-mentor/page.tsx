'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { 
  CheckCircle2, 
  DollarSign, 
  Users, 
  Clock, 
  Star, 
  ArrowRight,
  Briefcase,
  Sparkles,
  TrendingUp,
  Shield,
  HeartHandshake
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

const benefits = [
  {
    icon: DollarSign,
    title: 'Дополнительный доход',
    description: 'Зарабатывайте от ₽100,000 в месяц, делясь своим опытом',
  },
  {
    icon: Clock,
    title: 'Гибкий график',
    description: 'Работайте когда удобно вам. Полный контроль над расписанием',
  },
  {
    icon: Users,
    title: 'Развитие сообщества',
    description: 'Помогайте формировать следующее поколение профессионалов',
  },
  {
    icon: TrendingUp,
    title: 'Личный рост',
    description: 'Развивайте навыки коммуникации и лидерства',
  },
  {
    icon: Shield,
    title: 'Безопасные платежи',
    description: 'Гарантированные выплаты через защищённую систему',
  },
  {
    icon: HeartHandshake,
    title: 'Поддержка платформы',
    description: 'Мы помогаем с привлечением клиентов и продвижением',
  },
];

const steps = [
  {
    number: '01',
    title: 'Заполните анкету',
    description: 'Расскажите о своём опыте, экспертизе и целях менторинга',
  },
  {
    number: '02',
    title: 'Пройдите верификацию',
    description: 'Наша команда проверит вашу заявку в течение 48 часов',
  },
  {
    number: '03',
    title: 'Создайте профиль',
    description: 'Настройте услуги, расписание и цены',
  },
  {
    number: '04',
    title: 'Начните менторить',
    description: 'Получайте заявки и проводите первые сессии',
  },
];

const stats = [
  { value: '₽150K+', label: 'средний доход топ-менторов' },
  { value: '850+', label: 'активных менторов' },
  { value: '4.9', label: 'средний рейтинг' },
  { value: '92%', label: 'повторных сессий' },
];

const requirements = [
  '3+ года профессионального опыта',
  'Подтверждённая экспертиза в своей области',
  'Готовность проводить минимум 4 сессии в месяц',
  'Хорошие коммуникативные навыки',
  'Стабильный интернет для видеозвонков',
];

export default function BecomeMentorPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    linkedin: '',
    experience: '',
    expertise: '',
    motivation: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Заявка отправлена!\n\nИмя: ${formData.name}\nEmail: ${formData.email}\nЭкспертиза: ${formData.expertise}\n\nМы свяжемся с вами в ближайшее время!`);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-20">
        {/* Hero Section */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary-500/20 rounded-full blur-[150px]" />
            <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-accent-500/20 rounded-full blur-[150px]" />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-4xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm mb-6">
                <Sparkles className="w-4 h-4" />
                Присоединяйтесь к сообществу экспертов
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Станьте ментором на{' '}
                <span className="gradient-text">MentorHub</span>
              </h1>

              <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
                Делитесь знаниями, помогайте людям расти и зарабатывайте на своей экспертизе
              </p>

              <div className="flex flex-wrap justify-center gap-4">
                <a href="#application" className="btn-neon">
                  Подать заявку
                  <ArrowRight className="w-5 h-5 ml-2 inline" />
                </a>
                <a
                  href="#how-it-works"
                  className="px-6 py-3 border border-white/20 rounded-xl text-white hover:bg-white/5 transition-all"
                >
                  Как это работает
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 border-y border-white/5">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                    {stat.value}
                  </div>
                  <p className="text-slate-400 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Почему стоит стать ментором
              </h2>
              <p className="text-slate-400 max-w-2xl mx-auto">
                Присоединяйтесь к платформе, которая ценит экспертизу и создаёт условия для роста
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-6 rounded-2xl"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center mb-4">
                    <benefit.icon className="w-6 h-6 text-primary-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{benefit.title}</h3>
                  <p className="text-slate-400">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-20 bg-white/[0.02]">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Как стать ментором
              </h2>
              <p className="text-slate-400 max-w-2xl mx-auto">
                Простой процесс в 4 шага от заявки до первой сессии
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="text-6xl font-bold text-white/5 mb-4">{step.number}</div>
                  <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-slate-400">{step.description}</p>
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-primary-500/50 to-transparent" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Requirements */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Требования к менторам
                </h2>
                <p className="text-slate-400 mb-8">
                  Мы ищем экспертов, которые готовы делиться знаниями и помогать другим развиваться
                </p>
                <div className="space-y-4">
                  {requirements.map((req, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                      <span className="text-slate-300">{req}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="relative h-[400px] rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop"
                    alt="Mentoring"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Application Form */}
        <section id="application" className="py-20 bg-white/[0.02]">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl mx-auto"
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Заявка на менторство
                </h2>
                <p className="text-slate-400">
                  Заполните форму, и мы свяжемся с вами в течение 48 часов
                </p>
              </div>

              <form onSubmit={handleSubmit} className="glass-card p-8 rounded-2xl space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Имя *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Ваше имя"
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your@email.com"
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    LinkedIn профиль
                  </label>
                  <input
                    type="url"
                    value={formData.linkedin}
                    onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                    placeholder="https://linkedin.com/in/..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Опыт работы *
                  </label>
                  <select
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
                  >
                    <option value="" className="bg-slate-900">Выберите опыт</option>
                    <option value="3-5" className="bg-slate-900">3-5 лет</option>
                    <option value="5-10" className="bg-slate-900">5-10 лет</option>
                    <option value="10+" className="bg-slate-900">10+ лет</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Область экспертизы *
                  </label>
                  <input
                    type="text"
                    value={formData.expertise}
                    onChange={(e) => setFormData({ ...formData, expertise: e.target.value })}
                    placeholder="Например: Frontend Development, Product Management, Data Science"
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Почему вы хотите стать ментором? *
                  </label>
                  <textarea
                    value={formData.motivation}
                    onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                    placeholder="Расскажите о вашей мотивации и что вы можете дать менти"
                    rows={4}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-primary-500/50 focus:ring-2 focus:ring-primary-500/20 transition-all resize-none"
                  />
                </div>

                <button type="submit" className="w-full btn-neon py-4">
                  Отправить заявку
                  <ArrowRight className="w-5 h-5 ml-2 inline" />
                </button>

                <p className="text-center text-sm text-slate-500">
                  Нажимая кнопку, вы соглашаетесь с{' '}
                  <Link href="/terms" className="text-primary-400 hover:underline">
                    условиями использования
                  </Link>
                </p>
              </form>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
