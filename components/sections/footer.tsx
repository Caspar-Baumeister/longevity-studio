'use client'

import { getTranslations, type Locale } from '@/lib/i18n/translations'

export function Footer ({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)

  return (
    <footer className='border-t border-amber-900/20 py-12 px-4 sm:px-6 lg:px-8 mt-24 opacity-0 animate-fade-in-up' style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
      <div className='container mx-auto max-w-6xl'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          <div>
            <h3 className='text-xl font-semibold text-amber-100 mb-4'>
              {t.footer.title}
            </h3>
            <p className='text-amber-200/70 text-sm leading-relaxed'>
              Yoga, Acroyoga & Baby Classes for a Long, Healthy Life.
            </p>
          </div>

          <div>
            <h4 className='text-lg font-medium text-amber-100 mb-4'>
              {t.footer.contact}
            </h4>
            <ul className='space-y-2 text-sm text-amber-200/70'>
              <li>
                <a
                  href={`mailto:${t.footer.email}`}
                  className='hover:text-amber-100 transition-colors'
                >
                  {t.footer.email}
                </a>
              </li>
              <li className='text-amber-200/70'>
                {t.footer.location}
              </li>
            </ul>
          </div>

          <div>
            <h4 className='text-lg font-medium text-amber-100 mb-4'>
              Navigation
            </h4>
            <ul className='space-y-2 text-sm text-amber-200/70'>
              <li>
                <button
                  onClick={() => {
                    const element = document.getElementById('vision')
                    element?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }}
                  className='hover:text-amber-100 transition-colors text-left'
                >
                  {t.nav.vision}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    const element = document.getElementById('about')
                    element?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }}
                  className='hover:text-amber-100 transition-colors text-left'
                >
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    const element = document.getElementById('join-us')
                    element?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }}
                  className='hover:text-amber-100 transition-colors text-left'
                >
                  {t.nav.joinUs}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className='mt-12 pt-8 border-t border-amber-900/20 text-center text-sm text-amber-200/60'>
          <p>&copy; {new Date().getFullYear()} Longevity Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

