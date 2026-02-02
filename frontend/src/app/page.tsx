import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/sections/HeroSection'
import { StatsSection } from '@/components/sections/StatsSection'
import { MentorsSection } from '@/components/sections/MentorsSection'
import { HowItWorksSection } from '@/components/sections/HowItWorksSection'
import { CategoriesSection } from '@/components/sections/CategoriesSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { CTASection } from '@/components/sections/CTASection'

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero с Future Today эстетикой */}
        <HeroSection />
        
        {/* Статистика как у Solvery */}
        <StatsSection />
        
        {/* Карточки менторов (Solvery style) */}
        <MentorsSection />
        
        {/* Как это работает (Solvery) */}
        <HowItWorksSection />
        
        {/* Категории (Skillbox grid) */}
        <CategoriesSection />
        
        {/* Отзывы (Skillbox + Solvery) */}
        <TestimonialsSection />
        
        {/* CTA секция */}
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
