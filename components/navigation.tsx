'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Locale, getTranslations } from '@/lib/i18n/translations'
import { useEffect, useState } from 'react'

export function Navigation ({ locale }: { locale: Locale }) {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)
  const t = getTranslations(locale)

  useEffect(() => {
    setMounted(true)
  }, [])

  function toggleLanguage () {
    const newLocale: Locale = locale === 'en' ? 'de' : 'en'
    const currentPath = pathname || '/en'
    const newPath = currentPath.replace(`/${locale}`, `/${newLocale}`)
    window.location.href = newPath
  }

  function getHref (path: string) {
    return `/${locale}${path}`
  }

  if (!mounted) {
    return null
  }

  return (
    <nav className='fixed top-0 left-0 right-0 z-50 border-b border-amber-900/20 bg-gradient-to-b from-amber-950/80 to-amber-950/40 backdrop-blur-md'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex h-16 items-center justify-between'>
          <Link
            href={getHref('/')}
            className='text-xl font-semibold text-amber-100 transition-colors hover:text-amber-50'
          >
            Longevity Studio
          </Link>

          <div className='flex items-center gap-4'>
            <div className='hidden gap-2 sm:flex'>
              <Link
                href={getHref('/')}
                className='px-3 py-2 text-sm text-amber-200 transition-colors hover:text-amber-50 hover-glow rounded-lg'
              >
                {t.nav.home}
              </Link>
              <Link
                href={getHref('/about')}
                className='px-3 py-2 text-sm text-amber-200 transition-colors hover:text-amber-50 hover-glow rounded-lg'
              >
                {t.nav.about}
              </Link>
              <Link
                href={getHref('/join')}
                className='px-3 py-2 text-sm text-amber-200 transition-colors hover:text-amber-50 hover-glow rounded-lg'
              >
                {t.nav.joinUs}
              </Link>
              <Link
                href={getHref('/business')}
                className='px-3 py-2 text-sm text-amber-200 transition-colors hover:text-amber-50 hover-glow rounded-lg'
              >
                {t.nav.business}
              </Link>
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
