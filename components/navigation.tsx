'use client'

import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Locale, getTranslations } from '@/lib/i18n/translations'
import { useEffect, useState } from 'react'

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

export function Navigation ({ locale }: { locale: Locale }) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [mounted, setMounted] = useState(false)
  const t = getTranslations(locale)

  useEffect(() => {
    setMounted(true)
  }, [])

  function toggleLanguage () {
    const newLocale: Locale = locale === 'en' ? 'de' : 'en'
    const params = new URLSearchParams(searchParams.toString())
    params.set('lang', newLocale)
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  if (!mounted) {
    return null
  }

  return (
    <nav className='fixed top-0 left-0 right-0 z-50 border-b border-amber-900/20 bg-gradient-to-b from-amber-950/80 to-amber-950/40 backdrop-blur-md'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex h-16 items-center justify-between'>
          <button
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className='text-xl font-semibold text-amber-100 transition-colors hover:text-amber-50'
          >
            Longevity Studio
          </button>

          <div className='flex items-center gap-4'>
            <div className='hidden gap-2 sm:flex'>
              <button
                onClick={() => scrollToSection('vision')}
                className='px-3 py-2 text-sm text-amber-200 transition-colors hover:text-amber-50'
              >
                {t.nav.vision}
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className='px-3 py-2 text-sm text-amber-200 transition-colors hover:text-amber-50'
              >
                {t.nav.about}
              </button>
              <button
                onClick={() => scrollToSection('join-us')}
                className='px-3 py-2 text-sm text-amber-200 transition-colors hover:text-amber-50'
              >
                {t.nav.joinUs}
              </button>
            </div>

            <Button
              variant='ghost'
              size='sm'
              onClick={toggleLanguage}
              className='min-w-[60px]'
            >
              {locale === 'en' ? 'DE' : 'EN'}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}

