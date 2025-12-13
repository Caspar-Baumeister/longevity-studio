import React from 'react'
import { Navigation } from '@/components/navigation'
import { Hero } from '@/components/sections/hero'
import { Vision } from '@/components/sections/vision'
import { AboutTeaser } from '@/components/sections/about-teaser'
import { JoinUsTeaser } from '@/components/sections/join-us-teaser'
import { BusinessTeaser } from '@/components/sections/business-teaser'
import { Footer } from '@/components/sections/footer'
import { Suspense } from 'react'
import { type Locale } from '@/lib/i18n/translations'

function getLocale (lang: string | undefined): Locale {
  return lang === 'de' || lang === 'en' ? lang : 'en'
}

export default async function Home ({
  params
}: {
  params: Promise<{ lang?: string }>
}) {
  const resolvedParams = await params
  const locale = getLocale(resolvedParams?.lang)

  return (
    <>
      <Suspense fallback={<div className='h-16' />}>
        <Navigation locale={locale} />
      </Suspense>
      <main>
        <Hero locale={locale} />
        <Vision locale={locale} />
        <AboutTeaser locale={locale} />
        <JoinUsTeaser locale={locale} />
        <BusinessTeaser locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  )
}

