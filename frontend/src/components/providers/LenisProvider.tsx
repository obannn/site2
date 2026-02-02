'use client'

import { useEffect, useRef, ReactNode } from 'react'
import Lenis from '@studio-freight/lenis'

interface LenisProviderProps {
  children: ReactNode
}

/**
 * Lenis Provider - Обеспечивает плавную инерционную прокрутку
 * 
 * Взято из Future Today эстетики - премиальный скролл
 * делает UX намного более приятным и "дорогим"
 */
export function LenisProvider({ children }: LenisProviderProps) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    // Инициализация Lenis с оптимальными настройками
    const lenis = new Lenis({
      duration: 1.2, // Длительность анимации скролла
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Easing функция
      orientation: 'vertical', // Направление скролла
      gestureOrientation: 'vertical', // Направление жестов
      smoothWheel: true, // Плавный скролл колёсиком
      wheelMultiplier: 1, // Множитель скорости колёсика
      touchMultiplier: 2, // Множитель скорости тач-устройств
      infinite: false, // Бесконечный скролл (отключен)
    })

    lenisRef.current = lenis

    // RAF loop для обновления Lenis
    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    // Добавляем класс к html для CSS-хуков
    document.documentElement.classList.add('lenis')

    // Cleanup
    return () => {
      lenis.destroy()
      document.documentElement.classList.remove('lenis')
    }
  }, [])

  return <>{children}</>
}

/**
 * Hook для доступа к инстансу Lenis
 * Можно использовать для программной прокрутки
 */
export function useLenis() {
  // В реальном приложении здесь будет context
  return null
}
