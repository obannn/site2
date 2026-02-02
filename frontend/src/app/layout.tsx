import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import '@/styles/globals.css'
import { LenisProvider } from '@/components/providers/LenisProvider'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { ErrorBoundary } from '@/components/common/ErrorBoundary'
import { NotificationProvider } from '@/components/common/NotificationProvider'

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'MentorHub | Премиальная платформа IT-менторства',
    template: '%s | MentorHub',
  },
  description:
    'Найдите идеального ментора в сфере IT, аудита и консалтинга. Индивидуальные занятия с экспертами из топовых компаний.',
  keywords: [
    'менторство',
    'IT обучение',
    'консалтинг',
    'карьерное развитие',
    'программирование',
  ],
  authors: [{ name: 'MentorHub Team' }],
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: 'https://mentorhub.io',
    siteName: 'MentorHub',
    title: 'MentorHub | Премиальная платформа IT-менторства',
    description:
      'Найдите идеального ментора в сфере IT, аудита и консалтинга.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MentorHub | Премиальная платформа IT-менторства',
    description:
      'Найдите идеального ментора в сфере IT, аудита и консалтинга.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="ru"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased bg-surface-50 dark:bg-surface-950 text-surface-900 dark:text-surface-50 transition-colors duration-300">
        <ThemeProvider>
          <LenisProvider>
            <ErrorBoundary>
              {children}
              <NotificationProvider />
            </ErrorBoundary>
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
