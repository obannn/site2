import Link from 'next/link'
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send,
  Github,
  Linkedin,
  Twitter
} from 'lucide-react'

const footerLinks = {
  platform: {
    title: 'Платформа',
    links: [
      { name: 'Найти ментора', href: '/mentors' },
      { name: 'Стать ментором', href: '/become-mentor' },
      { name: 'Категории', href: '/categories' },
      { name: 'Как это работает', href: '/#how-it-works' },
    ],
  },
  company: {
    title: 'Компания',
    links: [
      { name: 'О нас', href: '/#about' },
      { name: 'Отзывы', href: '/#testimonials' },
      { name: 'Войти', href: '/auth' },
      { name: 'Регистрация', href: '/auth' },
    ],
  },
  support: {
    title: 'Поддержка',
    links: [
      { name: 'FAQ', href: '/#how-it-works' },
      { name: 'Помощь', href: '/become-mentor' },
      { name: 'Условия использования', href: '#' },
      { name: 'Политика конфиденциальности', href: '#' },
    ],
  },
}

const socialLinks = [
  { name: 'Telegram', icon: Send, href: 'https://t.me/mentorhub' },
  { name: 'GitHub', icon: Github, href: 'https://github.com/mentorhub' },
  { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/mentorhub' },
  { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/mentorhub' },
]

export function Footer() {
  return (
    <footer className="bg-surface-900 dark:bg-surface-950 text-surface-300">
      {/* Main Footer */}
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <span className="font-display text-xl font-bold text-white">
                MentorHub
              </span>
            </Link>
            
            <p className="text-surface-400 mb-6 max-w-sm">
              Премиальная платформа для IT-менторства. Найдите идеального наставника 
              и ускорьте свой карьерный рост.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a 
                href="mailto:hello@mentorhub.io" 
                className="flex items-center gap-3 text-surface-400 hover:text-primary-400 transition-colors"
              >
                <Mail className="w-5 h-5" />
                hello@mentorhub.io
              </a>
              <a 
                href="tel:+78001234567" 
                className="flex items-center gap-3 text-surface-400 hover:text-primary-400 transition-colors"
              >
                <Phone className="w-5 h-5" />
                8 (800) 123-45-67
              </a>
              <p className="flex items-center gap-3 text-surface-400">
                <MapPin className="w-5 h-5" />
                Москва, Россия
              </p>
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key}>
              <h4 className="font-semibold text-white mb-4">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-surface-400 hover:text-primary-400 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-surface-800">
        <div className="section-container py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-surface-500 text-sm">
              © {new Date().getFullYear()} MentorHub. Все права защищены.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-surface-800 hover:bg-surface-700 flex items-center justify-center transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5 text-surface-400" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
