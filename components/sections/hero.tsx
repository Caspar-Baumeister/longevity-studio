'use client'

import { Button } from '@/components/ui/button'
import { getTranslations, type Locale } from '@/lib/i18n/translations'
import Link from 'next/link'

function scrollToSection (id: string) {
  const element = document.getElementById(id)
  if (element) {
    const offset = 80
    const elementPosition = element.getBoundingClientRect().top
    const offsetPosition = elementPosition + window.pageYOffset - offset

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    })
  }
}

export function Hero ({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)

  return (
    <section className='relative min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8 overflow-hidden'>
      <div className='absolute inset-0 bg-gradient-to-br from-amber-900/10 via-transparent to-transparent pointer-events-none' />

      <div className='container mx-auto max-w-4xl text-center z-10 animate-fade-in-up'>
        <div className='mb-8'>
          <div className='inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-amber-700/30 to-amber-900/30 border border-amber-800/30 mb-6'>
            <div className='w-12 h-12 rounded-full bg-amber-600/40' />
          </div>
        </div>

        <h1 className='text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-br from-amber-100 to-amber-300 bg-clip-text text-transparent'>
          {t.hero.title}
        </h1>

        <p className='text-xl sm:text-2xl text-amber-200/90 mb-4 font-light'>
          {t.hero.subtitle}
        </p>

        <p className='text-lg text-amber-300/80 mb-12 max-w-2xl mx-auto leading-relaxed'>
          {t.hero.supportingText}
        </p>

        <div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
          <Link href={`/${locale}/join`}>
            <Button
              size='lg'
              className='w-full sm:w-auto'
            >
              {t.hero.ctaPrimary}
            </Button>
          </Link>
          <Button
            variant='secondary'
            size='lg'
            onClick={() => scrollToSection('vision')}
            className='w-full sm:w-auto'
          >
            {t.hero.ctaSecondary}
          </Button>
        </div>
      </div>

      <div className='absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce'>
        <div className='w-6 h-10 rounded-full border-2 border-amber-700/50 flex justify-center'>
          <div className='w-1 h-3 rounded-full bg-amber-700/50 mt-2' />
        </div>
      </div>
    </section>
  )
}

